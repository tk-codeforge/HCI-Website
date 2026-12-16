import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ThankYouReplica } from './thank-you-replica.entity';
import { LandingReplica } from '../landing-replica/landing-replica.entity';
import { RESERVED_SLUGS } from '../landing-replica/landing-replica.service';
import { CmsContent, PageType } from '../cms_content/entities/cms_content.entity';
import { CreateThankYouReplicaDto, UpdateThankYouReplicaDto } from './dto/thank-you-replica.dto';

export const DEFAULT_PHONE = '7303860818';
export const SLUG_BASE = 'thank-you-delhi-ncr';

const SAFE_URL = /^(\/|#|https?:\/\/|mailto:|tel:)/i;
const COLOR = /^#[0-9a-fA-F]{3,8}$/;

@Injectable()
export class ThankYouReplicaService {
  constructor(
    @InjectRepository(ThankYouReplica) private readonly repo: Repository<ThankYouReplica>,
    // The landing replicas point at thank-you pages through thank_you_redirect_url. Only that one column is
    // ever written (to keep it in step when a thank-you replica is renamed or deleted).
    @InjectRepository(LandingReplica) private readonly landingRepo: Repository<LandingReplica>,
    // read-only: the original thank-you page content is copied from here when a replica is created
    @InjectRepository(CmsContent) private readonly cmsRepo: Repository<CmsContent>,
  ) {}

  // ---------- helpers ----------
  private normalizePhone(value: string | undefined | null, label = 'Phone'): string {
    let digits = String(value ?? '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      throw new BadRequestException(`${label} must be a valid 10-digit Indian mobile number.`);
    }
    return digits;
  }

  private normalizeSlug(value: string): string {
    const slug = String(value ?? '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new BadRequestException('Slug may only contain lowercase letters, numbers and single hyphens (e.g. thank-you-delhi-ncr).');
    }
    if (slug.length > 160) throw new BadRequestException('Slug is too long.');
    if (RESERVED_SLUGS.has(slug)) {
      throw new BadRequestException(`"${slug}" is already used by the website. Choose a different slug.`);
    }
    return slug;
  }

  private async slugTaken(slug: string, ignoreId?: number) {
    const own = await this.repo.findOne({ where: { slug } });
    if (own && own.id !== ignoreId) return 'another thank-you page replica';
    const landing = await this.landingRepo.findOne({ where: { slug } });
    if (landing) return 'a landing page replica';
    return null;
  }

  private async assertSlugFree(slug: string, ignoreId?: number) {
    const clash = await this.slugTaken(slug, ignoreId);
    if (clash) throw new ConflictException(`Slug "${slug}" is already used by ${clash}.`);
  }

  // Keeps only the fields the thank-you page understands, with safe values.
  private sanitizeContent(input: any): Record<string, any> {
    const src = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const out: Record<string, any> = {};

    if (src.content !== undefined) out.content = String(src.content ?? '').slice(0, 200000);
    if (src.buttonText !== undefined) {
      const text = String(src.buttonText ?? '').trim().slice(0, 100);
      if (!text) throw new BadRequestException('Button text is required.');
      out.buttonText = text;
    }
    if (src.buttonBgColor !== undefined) out.buttonBgColor = COLOR.test(String(src.buttonBgColor)) ? String(src.buttonBgColor) : '#ff914d';
    if (src.buttonTextColor !== undefined) out.buttonTextColor = COLOR.test(String(src.buttonTextColor)) ? String(src.buttonTextColor) : '#ffffff';
    if (src.buttonFontSize !== undefined) {
      const size = Number(src.buttonFontSize);
      out.buttonFontSize = Number.isFinite(size) ? Math.min(48, Math.max(10, Math.round(size))) : 16;
    }
    if (src.buttonUrl !== undefined) {
      const url = String(src.buttonUrl ?? '').trim() || '/';
      if (!SAFE_URL.test(url)) {
        throw new BadRequestException('Button URL must start with /, #, http://, https://, mailto: or tel:');
      }
      out.buttonUrl = url.slice(0, 500);
    }
    if (src.buttonNewTab !== undefined) out.buttonNewTab = Boolean(src.buttonNewTab);
    return out;
  }

  // Reads the ORIGINAL /thank-you content (read-only).
  private async originalContent(): Promise<Record<string, any> | null> {
    const record = await this.cmsRepo.findOne({ where: { page_type: PageType.REDIRECT_THANK_YOU } });
    let data: any = record?.json_content ?? null;
    if (typeof data === 'string') {
      try { data = JSON.parse(data); } catch { data = null; }
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    try {
      const copy = this.sanitizeContent(data);
      return Object.keys(copy).length ? copy : null;
    } catch {
      return null;
    }
  }

  // ---------- public ----------
  async activeSlugs() {
    const rows = await this.repo.find({ where: { is_active: true }, select: ['slug'] });
    return rows.map((r) => ({ slug: r.slug }));
  }

  async findPublicBySlug(slug: string) {
    const row = await this.repo.findOne({ where: { slug: String(slug).toLowerCase(), is_active: true } });
    if (!row) throw new NotFoundException('Thank-you page replica not found');
    return row;
  }

  // ---------- admin ----------
  list() {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number) {
    const row = await this.repo.findOne({ where: { id } });
    if (!row) throw new NotFoundException('Thank-you page replica not found');
    return row;
  }

  async create(dto: CreateThankYouReplicaDto) {
    let slug: string;
    if (dto.slug && dto.slug.trim()) {
      slug = this.normalizeSlug(dto.slug);
      await this.assertSlugFree(slug);
    } else {
      slug = this.normalizeSlug(SLUG_BASE);
      for (let n = 2; await this.slugTaken(slug); n += 1) slug = `${SLUG_BASE}-${n}`;
    }

    const phone = this.normalizePhone(dto.phone || DEFAULT_PHONE);

    return this.repo.save(
      this.repo.create({
        name: (dto.name || '').trim() || 'Thank You - Delhi NCR',
        slug,
        phone,
        whatsapp: phone,
        noindex: true,
        is_active: true,
        head_code: null,
        body_code: null,
        google_analytics_enabled: false,
        google_analytics_code: null,
        meta_pixel_enabled: false,
        meta_pixel_code: null,
        conversion_api_enabled: false,
        conversion_api_code: null,
        // starts as a copy of the original thank-you page, then lives on its own
        content: await this.originalContent(),
      }),
    );
  }

  async update(id: number, dto: UpdateThankYouReplicaDto) {
    const row = await this.findOne(id);
    const oldSlug = row.slug;

    if (dto.slug !== undefined) {
      const slug = this.normalizeSlug(dto.slug);
      await this.assertSlugFree(slug, id);
      row.slug = slug;
    }
    if (dto.phone !== undefined) row.phone = this.normalizePhone(dto.phone, 'Phone');
    if (dto.whatsapp !== undefined) row.whatsapp = dto.whatsapp.trim() ? this.normalizePhone(dto.whatsapp, 'WhatsApp number') : row.phone;
    if (dto.name !== undefined && dto.name.trim()) row.name = dto.name.trim();
    if (dto.meta_title !== undefined) row.meta_title = dto.meta_title.trim() || null;
    if (dto.meta_description !== undefined) row.meta_description = dto.meta_description.trim() || null;
    if (dto.noindex !== undefined) row.noindex = dto.noindex;
    if (dto.is_active !== undefined) row.is_active = dto.is_active;
    if (dto.head_code !== undefined) row.head_code = dto.head_code.trim() || null;
    if (dto.body_code !== undefined) row.body_code = dto.body_code.trim() || null;
    if (dto.google_analytics_enabled !== undefined) row.google_analytics_enabled = dto.google_analytics_enabled;
    if (dto.google_analytics_code !== undefined) row.google_analytics_code = dto.google_analytics_code.trim() || null;
    if (dto.meta_pixel_enabled !== undefined) row.meta_pixel_enabled = dto.meta_pixel_enabled;
    if (dto.meta_pixel_code !== undefined) row.meta_pixel_code = dto.meta_pixel_code.trim() || null;
    if (dto.conversion_api_enabled !== undefined) row.conversion_api_enabled = dto.conversion_api_enabled;
    if (dto.conversion_api_code !== undefined) row.conversion_api_code = dto.conversion_api_code.trim() || null;
    if (dto.content !== undefined) row.content = this.sanitizeContent(dto.content);

    const saved = await this.repo.save(row);

    // Landing replicas that redirect here follow the new URL, so a rename never breaks them.
    if (saved.slug !== oldSlug) {
      await this.landingRepo.update({ thank_you_redirect_url: `/${oldSlug}` }, { thank_you_redirect_url: `/${saved.slug}` });
    }
    return saved;
  }

  async remove(id: number) {
    const row = await this.findOne(id);
    await this.repo.delete({ id });
    // Landing replicas that pointed here go back to their default behaviour (no redirect).
    await this.landingRepo.update({ thank_you_redirect_url: `/${row.slug}` }, { thank_you_redirect_url: null });
    return { deleted: true };
  }
}
