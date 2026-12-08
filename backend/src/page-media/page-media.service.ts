import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PageMedia } from './entities/page-media.entity';

const DEVICES = ['desktop', 'tablet', 'mobile'];

/** '/about-us/' , 'https://hcinterior.in/about-us' , 'about-us'  ->  '/about-us'.  Home variants -> '/'. */
export function normalizePagePath(input: string): string {
  let path = String(input ?? '').trim().split('#')[0].split('?')[0];
  path = path.replace(/^https?:\/\/[^/]+/i, '');
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, '');
  if (path === '' || path === '/home') return '/';
  return path;
}

const cleanText = (value: any, max: number): string | null => {
  if (value === undefined || value === null) return null;
  const text = String(value).trim().slice(0, max);
  return text || null;
};

@Injectable()
export class PageMediaService {
  constructor(
    @InjectRepository(PageMedia)
    private readonly repo: Repository<PageMedia>,
  ) {}

  findAll() {
    return this.repo.find({ order: { page_path: 'ASC' } });
  }

  findByPath(path: string) {
    return this.repo.findOne({ where: { page_path: normalizePagePath(path) } });
  }

  /** Create or update the record of one page. Only the fields that are sent are changed. */
  async upsert(body: any, user?: any) {
    if (!body?.page_path) throw new BadRequestException('page_path is required');
    const page_path = normalizePagePath(body.page_path);
    if (page_path.length > 255) throw new BadRequestException('page_path is too long');

    const record = (await this.repo.findOne({ where: { page_path } })) || this.repo.create({ page_path });

    if ('featured_image' in body) record.featured_image = cleanText(body.featured_image, 500);
    if ('featured_image_alt' in body) record.featured_image_alt = cleanText(body.featured_image_alt, 255);
    if ('banner_desktop' in body) record.banner_desktop = cleanText(body.banner_desktop, 500);
    if ('banner_mobile' in body) record.banner_mobile = cleanText(body.banner_mobile, 500);
    if ('banner_alt' in body) record.banner_alt = cleanText(body.banner_alt, 255);
    if ('banner_visible_on' in body) {
      const list = Array.isArray(body.banner_visible_on)
        ? DEVICES.filter((d) => body.banner_visible_on.map((x: any) => String(x).toLowerCase()).includes(d))
        : null;
      // all three ticked = default, stored as null
      record.banner_visible_on = list && list.length < DEVICES.length ? list : null;
    }
    record.updated_by = user?.username ?? record.updated_by ?? null;
    return this.repo.save(record);
  }

  async remove(id: number) {
    const record = await this.repo.findOne({ where: { id } });
    if (!record) throw new NotFoundException(`Page media ${id} not found`);
    await this.repo.delete(id);
    return { message: 'Removed', id, page_path: record.page_path };
  }

  /**
   * Used by GET /seo-tag/route: the Featured Image becomes the share image (og_image) of the page
   * unless an og_image was typed in the SEO Tag screen. Returns the SEO record untouched when the page has no featured image.
   */
  async withFeaturedImage<T extends Record<string, any>>(seoRecord: T, path: string): Promise<T> {
    try {
      const media = await this.findByPath(path);
      if (!media?.featured_image) return seoRecord;
      return {
        ...seoRecord,
        og_image: seoRecord?.og_image || media.featured_image,
        featured_image: media.featured_image,
        featured_image_alt: media.featured_image_alt,
      };
    } catch {
      return seoRecord;
    }
  }
}
