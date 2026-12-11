import {
  Injectable,
  Logger,
  NotFoundException,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { createHash } from 'crypto';
import { DataSource, In, Repository } from 'typeorm';
import { BrokenLink, BrokenLinkSourceType } from './broken-link.entity';
import { LinkScanRun } from './link-scan-run.entity';
import { NotFoundLog } from './not-found-log.entity';
import { NotFoundLogService } from './not-found-log.service';
import {
  extractLinksFromHtml,
  extractLinksFromValue,
  FoundLink,
  RawLink,
  toFoundLinks,
} from './link-extractor.util';
import { checkLink, LinkCheckResult } from './link-http-check.util';

const HOUR_MS = 60 * 60 * 1000;
const BATCH_SIZE = 25; // pages/blogs read from the database at a time
const PARALLEL_CHECKS = 6; // links checked at the same time

/** Where each kind of content lives and how its public URL / CMS screen look. */
interface SourceDef {
  type: BrokenLinkSourceType;
  table: string;
  columns: string;
  where: string;
  htmlColumns: string[];
  jsonColumns: string[];
  publicPath: (slug: string) => string;
  editPath: string;
}

const SOURCES: SourceDef[] = [
  {
    type: 'page',
    table: 'cms_pages',
    columns: 'id, title, content, banner_subtitle, faqs, accordions, content_blocks, seo_content',
    where: "status = 'Published' AND deleted_at IS NULL",
    htmlColumns: ['content', 'banner_subtitle'],
    jsonColumns: ['faqs', 'accordions', 'content_blocks'],
    publicPath: (slug) => `/${slug}`,
    editPath: '/cms/pages',
  },
  {
    type: 'basic_page',
    table: 'cms_basic_pages',
    columns: 'id, title, content, faqs, accordions, seo_content',
    where: "status = 'Published'",
    htmlColumns: ['content'],
    jsonColumns: ['faqs', 'accordions'],
    publicPath: (slug) => `/p/${slug}`,
    editPath: '/cms/basic-pages',
  },
  {
    type: 'blog',
    table: 'cms_blog',
    // the blog's FAQ / sidebar settings are stored inside `description` (hidden comment) - handled by the extractor
    columns: 'id, title, description, seo_content',
    where: "status = 'Published' AND deleted_at IS NULL",
    htmlColumns: ['description'],
    jsonColumns: [],
    publicPath: (slug) => `/blog/${slug}`,
    editPath: '/cms/blog',
  },
];

const slugOf = (seo: any): string => {
  try {
    const value = typeof seo === 'string' ? JSON.parse(seo) : seo;
    return String(value?.slug ?? '')
      .trim()
      .replace(/^\/+|\/+$/g, '');
  } catch {
    return '';
  }
};

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      out[index] = await fn(items[index]);
    }
  });
  await Promise.all(workers);
  return out;
}

@Injectable()
export class BrokenLinkCheckerService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger('BrokenLinkChecker');
  private running = false;
  private startTimer?: NodeJS.Timeout;
  private timer?: NodeJS.Timeout;

  /** Hours between automatic scans. Set LINK_CHECK_INTERVAL_HOURS in .env to change (default 24). */
  private get intervalHours(): number {
    const value = Number(process.env.LINK_CHECK_INTERVAL_HOURS);
    return value > 0 ? value : 24;
  }

  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(BrokenLink) private readonly linkRepository: Repository<BrokenLink>,
    @InjectRepository(LinkScanRun) private readonly runRepository: Repository<LinkScanRun>,
    @InjectRepository(NotFoundLog) private readonly logRepository: Repository<NotFoundLog>,
    private readonly notFoundLogService: NotFoundLogService,
  ) {}

  /* ------------------------------------------------------------------ */
  /* Schedule (no extra npm package: same timer approach as Trash)       */
  /* ------------------------------------------------------------------ */

  async onModuleInit() {
    try {
      // A scan cannot survive a restart: close any run that was left open.
      await this.runRepository.update(
        { status: 'running' },
        { status: 'failed', finished_at: new Date(), error: 'Interrupted by a server restart' },
      );
    } catch (error: any) {
      this.logger.warn(`Broken link tables are not ready yet: ${error?.message}`);
      return;
    }

    // Set LINK_CHECK_AUTO=false in .env to turn the schedule off (manual "Scan now" still works).
    if (String(process.env.LINK_CHECK_AUTO).toLowerCase() === 'false') return;

    this.startTimer = setTimeout(() => this.autoRun(), 3 * 60 * 1000);
    this.timer = setInterval(() => this.autoRun(), 30 * 60 * 1000);
  }

  onModuleDestroy() {
    if (this.startTimer) clearTimeout(this.startTimer);
    if (this.timer) clearInterval(this.timer);
  }

  private async autoRun() {
    if (this.running) return;
    try {
      const last = await this.runRepository.findOne({ where: { status: 'done' }, order: { id: 'DESC' } });
      if (last?.finished_at && Date.now() - new Date(last.finished_at).getTime() < this.intervalHours * HOUR_MS) return;
      await this.startScan('auto');
    } catch (error: any) {
      this.logger.warn(`Automatic scan could not start: ${error?.message}`);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Scan                                                                */
  /* ------------------------------------------------------------------ */

  /** Starts a scan in the background and returns straight away. */
  async startScan(triggerType: 'auto' | 'manual', startedBy?: string) {
    if (this.running) {
      return { started: false, running: true, run: await this.latestRun() };
    }
    this.running = true;
    try {
      const run = await this.runRepository.save(
        this.runRepository.create({
          status: 'running',
          trigger_type: triggerType,
          started_by: startedBy ? startedBy.slice(0, 255) : null,
          started_at: new Date(),
        }),
      );
      void this.execute(run);
      return { started: true, running: true, run };
    } catch (error) {
      this.running = false;
      throw error;
    }
  }

  private latestRun() {
    return this.runRepository.findOne({ where: {}, order: { id: 'DESC' } });
  }

  private async execute(run: LinkScanRun) {
    const cache = new Map<string, Promise<LinkCheckResult>>();
    const totals = { pages: 0, links: 0, broken: 0, redirect: 0, error: 0 };

    try {
      for (const source of SOURCES) {
        let lastId = 0;
        for (;;) {
          let rows: any[];
          try {
            rows = await this.dataSource.query(
              `SELECT ${source.columns} FROM ${source.table} WHERE ${source.where} AND id > ? ORDER BY id ASC LIMIT ${BATCH_SIZE}`,
              [lastId],
            );
          } catch (error: any) {
            this.logger.warn(`Skipping ${source.table}: ${error?.message}`);
            break;
          }
          if (!Array.isArray(rows) || !rows.length) break;

          for (const row of rows) {
            lastId = Number(row.id);
            try {
              const found = await this.scanSource(source, row, run.id, cache);
              totals.pages += 1;
              totals.links += found.links;
              totals.broken += found.broken;
              totals.redirect += found.redirect;
              totals.error += found.error;
            } catch (error: any) {
              this.logger.warn(`Could not scan ${source.type} #${row.id}: ${error?.message}`);
              // keep its old rows so they are not removed by the clean-up below
              await this.linkRepository.update(
                { source_type: source.type, source_id: Number(row.id) },
                { scan_run_id: run.id },
              );
            }
            await this.runRepository.update(run.id, {
              pages_scanned: totals.pages,
              links_checked: totals.links,
              broken_count: totals.broken,
              redirect_count: totals.redirect,
              error_count: totals.error,
            });
          }
          if (rows.length < BATCH_SIZE) break;
        }
      }

      // Pages that were unpublished / deleted / renamed since the last scan: their rows were not seen.
      await this.linkRepository
        .createQueryBuilder()
        .delete()
        .from(BrokenLink)
        .where('scan_run_id <> :id', { id: run.id })
        .execute();

      await this.runRepository.update(run.id, { status: 'done', finished_at: new Date(), error: null });
      this.logger.log(
        `Scan #${run.id} done: ${totals.pages} pages, ${totals.links} links, ${totals.broken} broken, ${totals.redirect} redirects, ${totals.error} unreachable.`,
      );
    } catch (error: any) {
      this.logger.error(`Scan #${run.id} failed: ${error?.message}`);
      await this.runRepository
        .update(run.id, { status: 'failed', finished_at: new Date(), error: String(error?.message || error).slice(0, 500) })
        .catch(() => undefined);
    } finally {
      this.running = false;
    }
  }

  private checkCached(link: FoundLink, cache: Map<string, Promise<LinkCheckResult>>) {
    let pending = cache.get(link.hash);
    if (!pending) {
      pending = checkLink(link.target, link.kind).catch(
        (error): LinkCheckResult => ({
          state: 'error',
          status: null,
          finalUrl: null,
          message: String(error?.message || 'Could not check').slice(0, 200),
        }),
      );
      cache.set(link.hash, pending);
    }
    return pending;
  }

  private collectLinks(source: SourceDef, row: any): FoundLink[] {
    const raw: RawLink[] = [];
    source.htmlColumns.forEach((column) => extractLinksFromHtml(typeof row[column] === 'string' ? row[column] : '', raw));
    source.jsonColumns.forEach((column) => extractLinksFromValue(row[column], raw));
    return toFoundLinks(raw);
  }

  private async scanSource(
    source: SourceDef,
    row: any,
    runId: number,
    cache: Map<string, Promise<LinkCheckResult>>,
  ) {
    const sourceId = Number(row.id);
    const slug = slugOf(row.seo_content);
    const links = this.collectLinks(source, row);

    const checked = await mapLimit(links, PARALLEL_CHECKS, async (link) => ({
      link,
      result: await this.checkCached(link, cache),
    }));
    const problems = checked.filter((item) => item.result.state !== 'ok');

    const now = new Date();
    const existing = await this.linkRepository.find({ where: { source_type: source.type, source_id: sourceId } });
    const existingByHash = new Map(existing.map((item) => [item.link_hash, item]));
    const keepHashes = new Set(problems.map((item) => item.link.hash));

    const stale = existing.filter((item) => !keepHashes.has(item.link_hash)).map((item) => item.id);
    if (stale.length) await this.linkRepository.delete(stale);

    const fresh: Partial<BrokenLink>[] = [];
    for (const { link, result } of problems) {
      const values: Partial<BrokenLink> = {
        source_title: String(row.title || '').slice(0, 255),
        source_path: slug ? source.publicPath(slug).slice(0, 500) : null,
        edit_path: source.editPath,
        link_url: link.display.slice(0, 1000),
        target: link.target.slice(0, 1000),
        link_text: link.text ? link.text.slice(0, 255) : null,
        link_kind: link.kind,
        result: result.state as 'broken' | 'redirect' | 'error',
        http_status: result.status,
        redirect_to: result.finalUrl ? result.finalUrl.slice(0, 1000) : null,
        error_message: result.message ? result.message.slice(0, 255) : null,
        scan_run_id: runId,
        last_checked_at: now,
      };
      const previous = existingByHash.get(link.hash);
      if (previous) {
        await this.linkRepository.update(previous.id, values);
      } else {
        fresh.push({
          ...values,
          source_type: source.type,
          source_id: sourceId,
          link_hash: link.hash,
          status: 'open',
        });
      }
    }
    if (fresh.length) await this.linkRepository.insert(fresh as any);

    return {
      links: links.length,
      broken: problems.filter((p) => p.result.state === 'broken').length,
      redirect: problems.filter((p) => p.result.state === 'redirect').length,
      error: problems.filter((p) => p.result.state === 'error').length,
    };
  }

  /* ------------------------------------------------------------------ */
  /* Read / manage (used by the CMS screen)                              */
  /* ------------------------------------------------------------------ */

  async getStatus() {
    const run = await this.latestRun();
    const lastDone = await this.runRepository.findOne({ where: { status: 'done' }, order: { id: 'DESC' } });
    const nextAuto =
      lastDone?.finished_at && String(process.env.LINK_CHECK_AUTO).toLowerCase() !== 'false'
        ? new Date(new Date(lastDone.finished_at).getTime() + this.intervalHours * HOUR_MS)
        : null;
    return {
      running: this.running,
      run,
      last_completed: lastDone || null,
      interval_hours: this.intervalHours,
      next_auto_scan: nextAuto,
    };
  }

  async findAll(query: {
    result?: string;
    status?: string;
    source_type?: string;
    search?: string;
    sort?: string;
    page?: string;
    limit?: string;
  }) {
    const page = Math.max(1, parseInt(query.page || '1', 10) || 1);
    const limit = Math.min(200, Math.max(1, parseInt(query.limit || '50', 10) || 50));
    const status = query.status === 'ignored' ? 'ignored' : query.status === 'all' ? null : 'open';
    const result = ['broken', 'redirect', 'error'].includes(String(query.result)) ? query.result : null;
    const sourceType = ['page', 'basic_page', 'blog'].includes(String(query.source_type)) ? query.source_type : null;
    const search = String(query.search || '').trim().slice(0, 200);

    const qb = this.linkRepository.createQueryBuilder('link');
    if (status) qb.andWhere('link.status = :status', { status });
    if (result) qb.andWhere('link.result = :result', { result });
    if (sourceType) qb.andWhere('link.source_type = :sourceType', { sourceType });
    if (search) {
      const escaped = search.replace(/[\\%_]/g, (c) => `\\${c}`);
      qb.andWhere(
        '(link.link_url LIKE :search OR link.source_title LIKE :search OR link.source_path LIKE :search OR link.link_text LIKE :search)',
        { search: `%${escaped}%` },
      );
    }

    if (query.sort === 'recent') {
      qb.orderBy('link.first_found_at', 'DESC').addOrderBy('link.id', 'DESC');
    } else {
      // "broken" < "error" < "redirect" alphabetically, which is also the order we want
      qb.orderBy('link.result', 'ASC').addOrderBy('link.source_title', 'ASC').addOrderBy('link.id', 'ASC');
    }

    const [items, total] = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    // How many real visitors already hit each broken internal link in the 404 log
    const hashByTarget = new Map<string, string>();
    items.forEach((item) => {
      if (item.link_kind !== 'internal' || item.result !== 'broken') return;
      const normalized = this.notFoundLogService.normalizeUrl(item.target);
      if (normalized) hashByTarget.set(item.target, createHash('sha1').update(normalized.toLowerCase()).digest('hex'));
    });
    const hitsByHash = new Map<string, number>();
    if (hashByTarget.size) {
      const logs = await this.logRepository.find({
        where: { url_hash: In(Array.from(new Set(hashByTarget.values()))) },
        select: ['url_hash', 'hits'],
      });
      logs.forEach((log) => hitsByHash.set(log.url_hash, Number(log.hits) || 0));
    }

    const rows = await this.linkRepository
      .createQueryBuilder('link')
      .select('link.status', 'status')
      .addSelect('link.result', 'result')
      .addSelect('COUNT(*)', 'links')
      .addSelect("COUNT(DISTINCT CONCAT(link.source_type, '-', link.source_id))", 'pages')
      .groupBy('link.status')
      .addGroupBy('link.result')
      .getRawMany();

    const summary = { broken: 0, redirect: 0, error: 0, ignored: 0 };
    rows.forEach((row) => {
      const count = Number(row.links) || 0;
      if (row.status === 'ignored') summary.ignored += count;
      else if (row.result in summary) summary[row.result as 'broken' | 'redirect' | 'error'] += count;
    });
    const pagesWithIssues = await this.linkRepository
      .createQueryBuilder('link')
      .select("COUNT(DISTINCT CONCAT(link.source_type, '-', link.source_id))", 'pages')
      .where("link.status = 'open'")
      .getRawOne();

    return {
      items: items.map((item) => ({
        ...item,
        not_found_hits: hitsByHash.get(hashByTarget.get(item.target) || '') || 0,
      })),
      total,
      page,
      limit,
      summary: { ...summary, pages_with_issues: Number(pagesWithIssues?.pages) || 0 },
    };
  }

  async updateStatus(id: number, status: 'open' | 'ignored') {
    const link = await this.linkRepository.findOne({ where: { id } });
    if (!link) throw new NotFoundException(`Broken link entry ${id} not found`);
    link.status = status;
    return this.linkRepository.save(link);
  }

  async remove(id: number) {
    const link = await this.linkRepository.findOne({ where: { id } });
    if (!link) throw new NotFoundException(`Broken link entry ${id} not found`);
    await this.linkRepository.remove(link);
    return { deleted: true };
  }
}
