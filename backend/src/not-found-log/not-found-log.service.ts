import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { createHash } from 'crypto';
import { Repository } from 'typeorm';
import { NotFoundLog, NotFoundLogStatus } from './not-found-log.entity';
import { Redirect } from '../redirects/entity/redirect.entity';

const SITE_ORIGIN = 'https://hcinterior.in';
const SITE_HOSTS = ['hcinterior.in', 'www.hcinterior.in', 'staging.hcinterior.in', 'localhost'];

// Never logged: CMS, admin and system paths.
const IGNORED_PREFIXES = ['/cms', '/dashboard', '/login', '/api', '/_next'];

// Tracking parameters are dropped so /page?utm_source=a and /page?utm_source=b count as one URL.
const TRACKING_PARAMS = /^(utm_.+|gclid|gbraid|wbraid|fbclid|msclkid|_gl|srsltid|_ga)$/i;

// Safety cap: new URLs stop being added after this many rows (existing rows keep counting).
const MAX_ROWS = 20000;

@Injectable()
export class NotFoundLogService {
  constructor(
    @InjectRepository(NotFoundLog)
    private readonly logRepository: Repository<NotFoundLog>,

    @InjectRepository(Redirect)
    private readonly redirectRepository: Repository<Redirect>,
  ) {}

  /** Returns "/path?query" (no trailing slash, no tracking params) or null if it must not be logged. */
  normalizeUrl(raw: string, allowAbsolute = false): string | null {
    if (typeof raw !== 'string') return null;
    const value = raw.trim();
    if (!value) return null;

    const isAbsolute = /^https?:\/\//i.test(value);
    if (isAbsolute && !allowAbsolute) return null;
    if (!isAbsolute && (!value.startsWith('/') || value.startsWith('//'))) return null;

    let parsed: URL;
    try {
      parsed = new URL(value, SITE_ORIGIN);
    } catch {
      return null;
    }
    if (isAbsolute && !SITE_HOSTS.includes(parsed.hostname.toLowerCase())) return null;

    let path = parsed.pathname.replace(/\/{2,}/g, '/');
    if (path.length > 1) path = path.replace(/\/+$/, '');
    if (!path) path = '/';

    const lower = path.toLowerCase();
    if (IGNORED_PREFIXES.some((p) => lower === p || lower.startsWith(`${p}/`))) return null;

    Array.from(parsed.searchParams.keys()).forEach((key) => {
      if (TRACKING_PARAMS.test(key)) parsed.searchParams.delete(key);
    });
    const search = parsed.searchParams.toString();

    const url = search ? `${path}?${search}` : path;
    return url.length <= 500 ? url : null;
  }

  private hashUrl(url: string): string {
    return createHash('sha1').update(url.toLowerCase()).digest('hex');
  }

  private cleanReferrer(referrer?: string): string | null {
    const value = typeof referrer === 'string' ? referrer.trim() : '';
    return value ? value.slice(0, 500) : null;
  }

  private incrementHit(urlHash: string, referrer: string | null) {
    const set: Record<string, any> = {
      hits: () => 'hits + 1',
      last_seen_at: () => 'CURRENT_TIMESTAMP',
    };
    if (referrer) set.last_referrer = referrer;

    return this.logRepository
      .createQueryBuilder()
      .update(NotFoundLog)
      .set(set as any)
      .where('url_hash = :urlHash', { urlHash })
      .execute();
  }

  /** Public: called by the website 404 page. Adds the URL or increases its hit count. */
  async record(rawUrl: string, rawReferrer?: string) {
    const url = this.normalizeUrl(rawUrl);
    if (!url) return { logged: false };

    const urlHash = this.hashUrl(url);
    const referrer = this.cleanReferrer(rawReferrer);

    const updated = await this.incrementHit(urlHash, referrer);
    if (updated.affected) return { logged: true };

    if ((await this.logRepository.count()) >= MAX_ROWS) return { logged: false };

    try {
      await this.logRepository.insert({
        url,
        url_hash: urlHash,
        hits: 1,
        last_referrer: referrer,
        status: 'open',
        last_seen_at: new Date(),
      });
    } catch (error: any) {
      // Same URL inserted at the same moment by another request.
      if (error?.code !== 'ER_DUP_ENTRY') throw error;
      await this.incrementHit(urlHash, referrer);
    }
    return { logged: true };
  }

  /** Marks rows "redirected" when an active redirect exists for them, and back to "open" when it is gone. */
  private async syncRedirectStatus() {
    const redirects = await this.redirectRepository.find({
      where: { is_active: true },
      select: ['id', 'old_url'],
    });

    const hashes = Array.from(
      new Set(
        redirects
          .map((r) => this.normalizeUrl(r.old_url, true))
          .filter(Boolean)
          .map((u) => this.hashUrl(u as string)),
      ),
    );

    const reopen = this.logRepository
      .createQueryBuilder()
      .update(NotFoundLog)
      .set({ status: 'open' })
      .where('status = :redirected', { redirected: 'redirected' });
    if (hashes.length) reopen.andWhere('url_hash NOT IN (:...hashes)', { hashes });
    await reopen.execute();

    if (hashes.length) {
      await this.logRepository
        .createQueryBuilder()
        .update(NotFoundLog)
        .set({ status: 'redirected' })
        .where('status = :open', { open: 'open' })
        .andWhere('url_hash IN (:...hashes)', { hashes })
        .execute();
    }
  }

  async findAll(query: {
    status?: string;
    search?: string;
    sort?: string;
    page?: string;
    limit?: string;
  }) {
    await this.syncRedirectStatus();

    const page = Math.max(1, parseInt(query.page || '1', 10) || 1);
    const limit = Math.min(200, Math.max(1, parseInt(query.limit || '50', 10) || 50));
    const status = ['open', 'ignored', 'redirected'].includes(String(query.status))
      ? (query.status as NotFoundLogStatus)
      : null;
    const search = String(query.search || '').trim().slice(0, 200);

    const qb = this.logRepository.createQueryBuilder('log');
    if (status) qb.andWhere('log.status = :status', { status });
    if (search) {
      const escaped = search.replace(/[\\%_]/g, (c) => `\\${c}`);
      qb.andWhere('log.url LIKE :search', { search: `%${escaped}%` });
    }

    if (query.sort === 'recent') {
      qb.orderBy('log.last_seen_at', 'DESC').addOrderBy('log.hits', 'DESC');
    } else {
      qb.orderBy('log.hits', 'DESC').addOrderBy('log.last_seen_at', 'DESC');
    }

    const [items, total] = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const summaryRows = await this.logRepository
      .createQueryBuilder('log')
      .select('log.status', 'status')
      .addSelect('COUNT(*)', 'urls')
      .addSelect('COALESCE(SUM(log.hits), 0)', 'hits')
      .groupBy('log.status')
      .getRawMany();

    const summary: Record<string, { urls: number; hits: number }> = {
      open: { urls: 0, hits: 0 },
      ignored: { urls: 0, hits: 0 },
      redirected: { urls: 0, hits: 0 },
    };
    summaryRows.forEach((row) => {
      if (summary[row.status]) {
        summary[row.status] = { urls: Number(row.urls) || 0, hits: Number(row.hits) || 0 };
      }
    });

    return { items, total, page, limit, summary };
  }

  async updateStatus(id: number, status: 'open' | 'ignored') {
    const log = await this.logRepository.findOne({ where: { id } });
    if (!log) throw new NotFoundException(`404 log entry ${id} not found`);
    log.status = status;
    await this.logRepository.save(log);
    // An entry that already has an active redirect goes straight back to "redirected".
    if (status === 'open') await this.syncRedirectStatus();
    return this.logRepository.findOne({ where: { id } });
  }

  async remove(id: number) {
    const log = await this.logRepository.findOne({ where: { id } });
    if (!log) throw new NotFoundException(`404 log entry ${id} not found`);
    await this.logRepository.remove(log);
    return { deleted: true };
  }
}
