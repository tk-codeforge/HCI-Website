// // import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { Repository } from 'typeorm';
// // import * as fs from 'fs';
// // import * as path from 'path';
// // import { BrandPartner } from './entities/brand-partner.entity';
// // import { BrandPartnerSetting } from './entities/brand-partner-setting.entity';
// // import { resolveBooleanPublishState } from '../auth/utils/cms-access.util';

// // export const BRAND_UPLOAD_DIR = './uploads/brand-partners';
// // const MAX_PAGES = 100;

// // const toBool = (value: any, fallback: boolean) => {
// //   if (value === undefined || value === null || value === '') return fallback;
// //   if (typeof value === 'boolean') return value;
// //   return ['true', '1', 'yes', 'active'].includes(String(value).toLowerCase());
// // };

// // // "example.com" -> "https://example.com"; only http(s) is accepted
// // const cleanWebsite = (value: any): string | null => {
// //   let url = String(value ?? '').trim();
// //   if (!url) return null;
// //   if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
// //   try {
// //     const parsed = new URL(url);
// //     if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) throw new Error();
// //     return parsed.toString().slice(0, 500);
// //   } catch {
// //     throw new BadRequestException('Enter a valid website address, e.g. https://www.brand.com');
// //   }
// // };

// // // "/About-us/?x=1#y" -> "/about-us"; "/" stays "/"
// // export const normalizePagePath = (value: any): string => {
// //   let p = String(value ?? '').trim().split('#')[0].split('?')[0].toLowerCase();
// //   if (!p.startsWith('/')) p = `/${p}`;
// //   p = p.replace(/\/{2,}/g, '/');
// //   if (p.length > 1) p = p.replace(/\/$/, '');
// //   return p;
// // };

// // @Injectable()
// // export class BrandPartnersService {
// //   constructor(
// //     @InjectRepository(BrandPartner) private readonly repo: Repository<BrandPartner>,
// //     @InjectRepository(BrandPartnerSetting) private readonly settingsRepo: Repository<BrandPartnerSetting>,
// //   ) {}

// //   private format(row: BrandPartner) {
// //     const base = `${process.env.BASE_URL}/uploads/brand-partners/`;
// //     return {
// //       id: row.id,
// //       name: row.name,
// //       logo_url: row.logo ? `${base}${row.logo}` : null,
// //       logo_alt: row.logo_alt || '',
// //       website_url: row.website_url || '',
// //       sort_order: row.sort_order,
// //       is_active: row.is_active,
// //     };
// //   }

// //   private removeFile(name?: string) {
// //     if (!name) return;
// //     try { fs.unlinkSync(path.join(BRAND_UPLOAD_DIR, name)); } catch { /* already gone */ }
// //   }

// //   /* ---------- admin ---------- */
// //   async findAll() {
// //     const rows = await this.repo.find({ order: { sort_order: 'ASC', id: 'ASC' } });
// //     return rows.map((row) => this.format(row));
// //   }

// //   async create(body: any, file: Express.Multer.File | undefined, user?: any) {
// //     const name = String(body?.name ?? '').trim().slice(0, 120);
// //     if (!name) throw new BadRequestException('Brand name is required.');
// //     if (!file) throw new BadRequestException('Brand logo (.webp, max 200 KB) is required.');
// //     const last = await this.repo.createQueryBuilder('b').select('MAX(b.sort_order)', 'max').getRawOne();
// //     const row = this.repo.create({
// //       name,
// //       logo: file.filename,
// //       logo_alt: String(body?.logo_alt ?? '').trim().slice(0, 255) || name,
// //       website_url: cleanWebsite(body?.website_url),
// //       sort_order: Number(last?.max ?? -1) + 1,
// //       is_active: !!resolveBooleanPublishState(toBool(body?.is_active, true), user),
// //     });
// //     return this.format(await this.repo.save(row));
// //   }

// //   async update(id: number, body: any, file: Express.Multer.File | undefined, user?: any) {
// //     const row = await this.repo.findOne({ where: { id } });
// //     if (!row) throw new NotFoundException('Brand not found.');
// //     if (body?.name !== undefined) {
// //       const name = String(body.name).trim().slice(0, 120);
// //       if (!name) throw new BadRequestException('Brand name is required.');
// //       row.name = name;
// //     }
// //     if (body?.logo_alt !== undefined) row.logo_alt = String(body.logo_alt).trim().slice(0, 255);
// //     if (body?.website_url !== undefined) row.website_url = cleanWebsite(body.website_url);
// //     if (body?.is_active !== undefined) row.is_active = !!resolveBooleanPublishState(toBool(body.is_active, row.is_active), user);
// //     if (file) {
// //       this.removeFile(row.logo);
// //       row.logo = file.filename;
// //     }
// //     return this.format(await this.repo.save(row));
// //   }

// //   async remove(id: number) {
// //     const row = await this.repo.findOne({ where: { id } });
// //     if (!row) throw new NotFoundException('Brand not found.');
// //     this.removeFile(row.logo);
// //     await this.repo.remove(row);
// //     return { deleted: true };
// //   }

// //   // ids in the new order, first = shown first
// //   async reorder(ids: any) {
// //     if (!Array.isArray(ids) || ids.some((id) => !Number.isInteger(Number(id)))) {
// //       throw new BadRequestException('ids must be an array of brand ids.');
// //     }
// //     await this.repo.manager.transaction(async (manager) => {
// //       for (let i = 0; i < ids.length; i += 1) {
// //         await manager.update(BrandPartner, { id: Number(ids[i]) }, { sort_order: i });
// //       }
// //     });
// //     return this.findAll();
// //   }

// //   /* ---------- settings ---------- */
// //   async getSettings() {
// //     let row = await this.settingsRepo.findOne({ where: { id: 1 } });
// //     if (!row) {
// //       row = await this.settingsRepo.save(
// //         this.settingsRepo.create({
// //           id: 1,
// //           heading: 'Brands We Work With',
// //           subheading: 'Quality materials from trusted partners',
// //           enabled: true,
// //           pages: ['/'],
// //         }),
// //       );
// //     }
// //     return { heading: row.heading, subheading: row.subheading || '', enabled: row.enabled, pages: Array.isArray(row.pages) ? row.pages : [] };
// //   }

// //   async updateSettings(body: any, user?: any) {
// //     const current = await this.getSettings();
// //     const row = await this.settingsRepo.findOne({ where: { id: 1 } });
// //     if (body?.heading !== undefined) row.heading = String(body.heading).trim().slice(0, 150);
// //     if (body?.subheading !== undefined) row.subheading = String(body.subheading).trim().slice(0, 255);
// //     if (body?.enabled !== undefined) row.enabled = !!resolveBooleanPublishState(toBool(body.enabled, current.enabled), user);
// //     if (body?.pages !== undefined) {
// //       if (!Array.isArray(body.pages)) throw new BadRequestException('pages must be an array.');
// //       const pages = Array.from(new Set(body.pages.slice(0, MAX_PAGES).map(normalizePagePath)));
// //       if (pages.some((p: string) => !/^\/[a-z0-9\-_/.]*$/.test(p))) {
// //         throw new BadRequestException('Page paths may only contain letters, numbers, - _ . and /');
// //       }
// //       row.pages = pages as string[];
// //     }
// //     await this.settingsRepo.save(row);
// //     return this.getSettings();
// //   }

// //   /* ---------- public (website) ---------- */
// //   async getPublic(pagePath: string) {
// //     const settings = await this.getSettings();
// //     const current = normalizePagePath(pagePath);
// //     if (!settings.enabled || !settings.pages.includes(current)) return { show: false };
// //     const rows = await this.repo.find({ where: { is_active: true }, order: { sort_order: 'ASC', id: 'ASC' } });
// //     if (!rows.length) return { show: false };
// //     return {
// //       show: true,
// //       heading: settings.heading,
// //       subheading: settings.subheading,
// //       logos: rows.map((row) => {
// //         const f = this.format(row);
// //         return { id: f.id, name: f.name, logo_url: f.logo_url, logo_alt: f.logo_alt, website_url: f.website_url };
// //       }),
// //     };
// //   }
// // }




// import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import * as fs from 'fs';
// import * as path from 'path';
// import { BrandPartner } from './entities/brand-partner.entity';
// import { BrandPartnerSetting } from './entities/brand-partner-setting.entity';
// import { resolveBooleanPublishState } from '../auth/utils/cms-access.util';

// export const BRAND_UPLOAD_DIR = './uploads/brand-partners';
// const MAX_PAGES = 100;

// const toBool = (value: any, fallback: boolean) => {
//   if (value === undefined || value === null || value === '') return fallback;
//   if (typeof value === 'boolean') return value;
//   return ['true', '1', 'yes', 'active'].includes(String(value).toLowerCase());
// };

// // "example.com" -> "https://example.com"; only http(s) is accepted
// const cleanWebsite = (value: any): string | null => {
//   let url = String(value ?? '').trim();
//   if (!url) return null;
//   if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
//   try {
//     const parsed = new URL(url);
//     if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) throw new Error();
//     return parsed.toString().slice(0, 500);
//   } catch {
//     throw new BadRequestException('Enter a valid website address, e.g. https://www.brand.com');
//   }
// };

// // "/About-us/?x=1#y" -> "/about-us"; "/" stays "/"
// export const normalizePagePath = (value: any): string => {
//   let p = String(value ?? '').trim().split('#')[0].split('?')[0].toLowerCase();
//   if (!p.startsWith('/')) p = `/${p}`;
//   p = p.replace(/\/{2,}/g, '/');
//   if (p.length > 1) p = p.replace(/\/$/, '');
//   return p;
// };

// @Injectable()
// export class BrandPartnersService {
//   constructor(
//     @InjectRepository(BrandPartner) private readonly repo: Repository<BrandPartner>,
//     @InjectRepository(BrandPartnerSetting) private readonly settingsRepo: Repository<BrandPartnerSetting>,
//   ) {}

//   private format(row: BrandPartner) {
//     const base = `${process.env.BASE_URL}/uploads/brand-partners/`;
//     return {
//       id: row.id,
//       name: row.name,
//       logo_url: row.logo ? `${base}${row.logo}` : null,
//       logo_alt: row.logo_alt || '',
//       website_url: row.website_url || '',
//       sort_order: row.sort_order,
//       is_active: row.is_active,
//     };
//   }

//   private removeFile(name?: string) {
//     if (!name) return;
//     try { fs.unlinkSync(path.join(BRAND_UPLOAD_DIR, name)); } catch { /* already gone */ }
//   }

//   /* ---------- admin ---------- */
//   async findAll() {
//     const rows = await this.repo.find({ order: { sort_order: 'ASC', id: 'ASC' } });
//     return rows.map((row) => this.format(row));
//   }

//   async create(body: any, file: Express.Multer.File | undefined, user?: any) {
//     const name = String(body?.name ?? '').trim().slice(0, 120);
//     if (!name) throw new BadRequestException('Brand name is required.');
//     if (!file) throw new BadRequestException('Brand logo image is required.');
//     const last = await this.repo.createQueryBuilder('b').select('MAX(b.sort_order)', 'max').getRawOne();
//     const row = this.repo.create({
//       name,
//       logo: file.filename,
//       logo_alt: String(body?.logo_alt ?? '').trim().slice(0, 255) || name,
//       website_url: cleanWebsite(body?.website_url),
//       sort_order: Number(last?.max ?? -1) + 1,
//       is_active: !!resolveBooleanPublishState(toBool(body?.is_active, true), user),
//     });
//     return this.format(await this.repo.save(row));
//   }

//   async update(id: number, body: any, file: Express.Multer.File | undefined, user?: any) {
//     const row = await this.repo.findOne({ where: { id } });
//     if (!row) throw new NotFoundException('Brand not found.');
//     if (body?.name !== undefined) {
//       const name = String(body.name).trim().slice(0, 120);
//       if (!name) throw new BadRequestException('Brand name is required.');
//       row.name = name;
//     }
//     if (body?.logo_alt !== undefined) row.logo_alt = String(body.logo_alt).trim().slice(0, 255);
//     if (body?.website_url !== undefined) row.website_url = cleanWebsite(body.website_url);
//     if (body?.is_active !== undefined) row.is_active = !!resolveBooleanPublishState(toBool(body.is_active, row.is_active), user);
//     if (file) {
//       this.removeFile(row.logo);
//       row.logo = file.filename;
//     }
//     return this.format(await this.repo.save(row));
//   }

//   async remove(id: number) {
//     const row = await this.repo.findOne({ where: { id } });
//     if (!row) throw new NotFoundException('Brand not found.');
//     this.removeFile(row.logo);
//     await this.repo.remove(row);
//     return { deleted: true };
//   }

//   // ids in the new order, first = shown first
//   async reorder(ids: any) {
//     if (!Array.isArray(ids) || ids.some((id) => !Number.isInteger(Number(id)))) {
//       throw new BadRequestException('ids must be an array of brand ids.');
//     }
//     await this.repo.manager.transaction(async (manager) => {
//       for (let i = 0; i < ids.length; i += 1) {
//         await manager.update(BrandPartner, { id: Number(ids[i]) }, { sort_order: i });
//       }
//     });
//     return this.findAll();
//   }

//   /* ---------- settings ---------- */
//   async getSettings() {
//     let row = await this.settingsRepo.findOne({ where: { id: 1 } });
//     if (!row) {
//       row = await this.settingsRepo.save(
//         this.settingsRepo.create({
//           id: 1,
//           heading: 'Brands We Work With',
//           subheading: 'Quality materials from trusted partners',
//           enabled: true,
//           pages: ['/'],
//         }),
//       );
//     }
//     return { heading: row.heading, subheading: row.subheading || '', enabled: row.enabled, pages: Array.isArray(row.pages) ? row.pages : [] };
//   }

//   async updateSettings(body: any, user?: any) {
//     const current = await this.getSettings();
//     const row = await this.settingsRepo.findOne({ where: { id: 1 } });
//     if (body?.heading !== undefined) row.heading = String(body.heading).trim().slice(0, 150);
//     if (body?.subheading !== undefined) row.subheading = String(body.subheading).trim().slice(0, 255);
//     if (body?.enabled !== undefined) row.enabled = !!resolveBooleanPublishState(toBool(body.enabled, current.enabled), user);
//     if (body?.pages !== undefined) {
//       if (!Array.isArray(body.pages)) throw new BadRequestException('pages must be an array.');
//       const pages = Array.from(new Set(body.pages.slice(0, MAX_PAGES).map(normalizePagePath)));
//       if (pages.some((p: string) => !/^\/[a-z0-9\-_/.]*$/.test(p))) {
//         throw new BadRequestException('Page paths may only contain letters, numbers, - _ . and /');
//       }
//       row.pages = pages as string[];
//     }
//     await this.settingsRepo.save(row);
//     return this.getSettings();
//   }

//   /* ---------- public (website) ---------- */
//   async getPublic(pagePath: string) {
//     const settings = await this.getSettings();
//     const current = normalizePagePath(pagePath);
//     if (!settings.enabled || !settings.pages.includes(current)) return { show: false };
//     const rows = await this.repo.find({ where: { is_active: true }, order: { sort_order: 'ASC', id: 'ASC' } });
//     if (!rows.length) return { show: false };
//     return {
//       show: true,
//       heading: settings.heading,
//       subheading: settings.subheading,
//       logos: rows.map((row) => {
//         const f = this.format(row);
//         return { id: f.id, name: f.name, logo_url: f.logo_url, logo_alt: f.logo_alt, website_url: f.website_url };
//       }),
//     };
//   }
// }




import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';
import { BrandPartner } from './entities/brand-partner.entity';
import { BrandPartnerSetting } from './entities/brand-partner-setting.entity';
import { resolveBooleanPublishState } from '../auth/utils/cms-access.util';

export const BRAND_UPLOAD_DIR = './uploads/brand-partners';
const MAX_PAGES = 100;

const toBool = (value: any, fallback: boolean) => {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value === 'boolean') return value;
  return ['true', '1', 'yes', 'active'].includes(String(value).toLowerCase());
};

// "example.com" -> "https://example.com"; only http(s) is accepted
const cleanWebsite = (value: any): string | null => {
  let url = String(value ?? '').trim();
  if (!url) return null;
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  try {
    const parsed = new URL(url);
    if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) throw new Error();
    return parsed.toString().slice(0, 500);
  } catch {
    throw new BadRequestException('Enter a valid website address, e.g. https://www.brand.com');
  }
};

// "/About-us/?x=1#y" -> "/about-us"; "/" stays "/"
export const normalizePagePath = (value: any): string => {
  let p = String(value ?? '').trim().split('#')[0].split('?')[0].toLowerCase();
  if (!p.startsWith('/')) p = `/${p}`;
  p = p.replace(/\/{2,}/g, '/');
  if (p.length > 1) p = p.replace(/\/$/, '');
  return p;
};

@Injectable()
export class BrandPartnersService {
  constructor(
    @InjectRepository(BrandPartner) private readonly repo: Repository<BrandPartner>,
    @InjectRepository(BrandPartnerSetting) private readonly settingsRepo: Repository<BrandPartnerSetting>,
  ) {}

  private format(row: BrandPartner) {
    const base = `${process.env.BASE_URL}/uploads/brand-partners/`;
    return {
      id: row.id,
      name: row.name,
      logo_url: row.logo ? `${base}${row.logo}` : null,
      logo_alt: row.logo_alt || '',
      website_url: row.website_url || '',
      sort_order: row.sort_order,
      is_active: row.is_active,
    };
  }

  private removeFile(name?: string) {
    if (!name) return;
    try { fs.unlinkSync(path.join(BRAND_UPLOAD_DIR, name)); } catch { /* already gone */ }
  }

  /* ---------- admin ---------- */
  async findAll() {
    const rows = await this.repo.find({ order: { sort_order: 'ASC', id: 'ASC' } });
    return rows.map((row) => this.format(row));
  }

  async create(body: any, file: Express.Multer.File | undefined, user?: any) {
    const name = String(body?.name ?? '').trim().slice(0, 120);
    if (!name) throw new BadRequestException('Brand name is required.');
    if (!file) throw new BadRequestException('Brand logo image is required.');
    const last = await this.repo.createQueryBuilder('b').select('MAX(b.sort_order)', 'max').getRawOne();
    const row = this.repo.create({
      name,
      logo: file.filename,
      logo_alt: String(body?.logo_alt ?? '').trim().slice(0, 255) || name,
      website_url: cleanWebsite(body?.website_url),
      sort_order: Number(last?.max ?? -1) + 1,
      is_active: !!resolveBooleanPublishState(toBool(body?.is_active, true), user),
    });
    return this.format(await this.repo.save(row));
  }

  async update(id: number, body: any, file: Express.Multer.File | undefined, user?: any) {
    const row = await this.repo.findOne({ where: { id } });
    if (!row) throw new NotFoundException('Brand not found.');
    if (body?.name !== undefined) {
      const name = String(body.name).trim().slice(0, 120);
      if (!name) throw new BadRequestException('Brand name is required.');
      row.name = name;
    }
    if (body?.logo_alt !== undefined) row.logo_alt = String(body.logo_alt).trim().slice(0, 255);
    if (body?.website_url !== undefined) row.website_url = cleanWebsite(body.website_url);
    if (body?.is_active !== undefined) row.is_active = !!resolveBooleanPublishState(toBool(body.is_active, row.is_active), user);
    if (file) {
      this.removeFile(row.logo);
      row.logo = file.filename;
    }
    return this.format(await this.repo.save(row));
  }

  async remove(id: number) {
    const row = await this.repo.findOne({ where: { id } });
    if (!row) throw new NotFoundException('Brand not found.');
    this.removeFile(row.logo);
    await this.repo.remove(row);
    return { deleted: true };
  }

  // ids in the new order, first = shown first
  async reorder(ids: any) {
    if (!Array.isArray(ids) || ids.some((id) => !Number.isInteger(Number(id)))) {
      throw new BadRequestException('ids must be an array of brand ids.');
    }
    await this.repo.manager.transaction(async (manager) => {
      for (let i = 0; i < ids.length; i += 1) {
        await manager.update(BrandPartner, { id: Number(ids[i]) }, { sort_order: i });
      }
    });
    return this.findAll();
  }

  /* ---------- settings ---------- */
  async getSettings() {
    let row = await this.settingsRepo.findOne({ where: { id: 1 } });
    if (!row) {
      row = await this.settingsRepo.save(
        this.settingsRepo.create({
          id: 1,
          heading: 'Brands We Work With',
          subheading: 'Quality materials from trusted partners',
          enabled: true,
          pages: ['/'],
        }),
      );
    }
    return { heading: row.heading, subheading: row.subheading || '', heading_html: row.heading_html ?? null, subheading_html: row.subheading_html ?? null, enabled: row.enabled, pages: Array.isArray(row.pages) ? row.pages : [] };
  }

  async updateSettings(body: any, user?: any) {
    const current = await this.getSettings();
    const row = await this.settingsRepo.findOne({ where: { id: 1 } });
    if (body?.heading !== undefined) row.heading = String(body.heading).trim().slice(0, 150);
    if (body?.subheading !== undefined) row.subheading = String(body.subheading).trim().slice(0, 255);
    // Editor HTML: stored as sent; a plain-text copy is kept in heading / subheading (aria-label, fallback)
    for (const [field, plain, max] of [['heading_html', 'heading', 150], ['subheading_html', 'subheading', 255]] as const) {
      if (typeof body?.[field] !== 'string') continue;
      const html = body[field].trim();
      if (Buffer.byteLength(html, 'utf8') > 65535) {
        throw new BadRequestException(`${plain} content is too large (maximum 64 KB).`);
      }
      row[field] = html;
      row[plain] = html
        .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, max);
    }
    if (body?.enabled !== undefined) row.enabled = !!resolveBooleanPublishState(toBool(body.enabled, current.enabled), user);
    if (body?.pages !== undefined) {
      if (!Array.isArray(body.pages)) throw new BadRequestException('pages must be an array.');
      const pages = Array.from(new Set<string>(body.pages.slice(0, MAX_PAGES).map(normalizePagePath)));
      if (pages.some((p: string) => !/^\/[a-z0-9\-_/.]*$/.test(p))) {
        throw new BadRequestException('Page paths may only contain letters, numbers, - _ . and /');
      }
      row.pages = pages as string[];
    }
    await this.settingsRepo.save(row);
    return this.getSettings();
  }

  /* ---------- public (website) ---------- */
  async getPublic(pagePath: string) {
    const settings = await this.getSettings();
    const current = normalizePagePath(pagePath);
    if (!settings.enabled || !settings.pages.includes(current)) return { show: false };
    const rows = await this.repo.find({ where: { is_active: true }, order: { sort_order: 'ASC', id: 'ASC' } });
    if (!rows.length) return { show: false };
    return {
      show: true,
      heading: settings.heading,
      subheading: settings.subheading,
      heading_html: settings.heading_html,
      subheading_html: settings.subheading_html,
      logos: rows.map((row) => {
        const f = this.format(row);
        return { id: f.id, name: f.name, logo_url: f.logo_url, logo_alt: f.logo_alt, website_url: f.website_url };
      }),
    };
  }
}
