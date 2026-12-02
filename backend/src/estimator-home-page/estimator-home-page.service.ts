// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { basename } from 'path';
// import { EstimatorHomePage } from './entities/estimator-home-page.entity';

// const HEADING_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
// const IMAGE_KEYS = ['apartment', 'villa', 'flat'] as const;

// @Injectable()
// export class EstimatorHomePageService {
//   constructor(
//     @InjectRepository(EstimatorHomePage)
//     private readonly repo: Repository<EstimatorHomePage>,
//   ) {}

//   private imageBaseUrl() {
//     return `${process.env.BASE_URL || 'http://localhost:9999'}/uploads/estimator-home/`;
//   }

//   private toResponse(row?: EstimatorHomePage | null) {
//     const baseUrl = this.imageBaseUrl();
//     const url = (value?: string | null) =>
//       value ? (value.startsWith('http') ? value : baseUrl + basename(value)) : null;

//     // Empty / null values tell the frontend to keep its built-in defaults.
//     return {
//       heading: row?.heading || '',
//       heading_tag: row?.heading_tag || 'h3',
//       content: row?.content || '',
//       apartment_image: url(row?.apartment_image),
//       apartment_image_alt: row?.apartment_image_alt || '',
//       villa_image: url(row?.villa_image),
//       villa_image_alt: row?.villa_image_alt || '',
//       flat_image: url(row?.flat_image),
//       flat_image_alt: row?.flat_image_alt || '',
//     };
//   }

//   async getSettings() {
//     const row = await this.repo.findOne({ where: {}, order: { id: 'ASC' } });
//     return this.toResponse(row);
//   }

//   async updateSettings(dto: any, files: Record<string, Express.Multer.File[]> = {}) {
//     let row = await this.repo.findOne({ where: {}, order: { id: 'ASC' } });
//     if (!row) row = this.repo.create({});

//     if (dto.heading !== undefined) row.heading = String(dto.heading).trim().slice(0, 255);
//     if (dto.heading_tag !== undefined && HEADING_TAGS.includes(String(dto.heading_tag))) {
//       row.heading_tag = String(dto.heading_tag);
//     }
//     if (dto.content !== undefined) row.content = String(dto.content);

//     for (const key of IMAGE_KEYS) {
//       const imageField = `${key}_image` as const;
//       const altField = `${key}_image_alt` as const;

//       if (dto[altField] !== undefined) row[altField] = String(dto[altField]).trim().slice(0, 255);

//       const uploaded = files?.[imageField]?.[0];
//       if (uploaded) {
//         row[imageField] = basename(uploaded.path || uploaded.filename);
//       } else if (String(dto[`reset_${imageField}`]) === 'true') {
//         row[imageField] = null; // go back to the built-in default image
//       }
//     }

//     await this.repo.save(row);
//     return this.toResponse(row);
//   }
// }


import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { basename } from 'path';
import { EstimatorHomePage } from './entities/estimator-home-page.entity';

const HEADING_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
const IMAGE_KEYS = ['apartment', 'villa', 'flat'] as const;

// Per-card size fields: suffix -> [min, max] in px. Keep in sync with SIZE_FIELDS in the CMS page.
const SIZE_FIELDS: Record<string, [number, number]> = {
  bhk_label_size: [10, 40],
  bhk_radio_size: [12, 48],
  check_size: [16, 64],
  image_size: [50, 200], // % of the default image box (100 = as it is today)
};

@Injectable()
export class EstimatorHomePageService {
  constructor(
    @InjectRepository(EstimatorHomePage)
    private readonly repo: Repository<EstimatorHomePage>,
  ) {}

  private imageBaseUrl() {
    return `${process.env.BASE_URL || 'http://localhost:9999'}/uploads/estimator-home/`;
  }

  private toResponse(row?: EstimatorHomePage | null) {
    const baseUrl = this.imageBaseUrl();
    const url = (value?: string | null) =>
      value ? (value.startsWith('http') ? value : baseUrl + basename(value)) : null;

    // Empty / null values tell the frontend to keep its built-in defaults.
    const res: Record<string, any> = {
      heading: row?.heading || '',
      heading_tag: row?.heading_tag || 'h3',
      content: row?.content || '',
    };

    for (const key of IMAGE_KEYS) {
      const r = row as any;
      res[`${key}_heading`] = r?.[`${key}_heading`] || '';
      res[`${key}_heading_tag`] = r?.[`${key}_heading_tag`] || 'h5';
      for (const suffix of Object.keys(SIZE_FIELDS)) {
        res[`${key}_${suffix}`] = r?.[`${key}_${suffix}`] ?? null;
      }
      res[`${key}_image`] = url(r?.[`${key}_image`]);
      res[`${key}_image_alt`] = r?.[`${key}_image_alt`] || '';
    }
    return res;
  }

  async getSettings() {
    const row = await this.repo.findOne({ where: {}, order: { id: 'ASC' } });
    return this.toResponse(row);
  }

  async updateSettings(dto: any, files: Record<string, Express.Multer.File[]> = {}) {
    let row = await this.repo.findOne({ where: {}, order: { id: 'ASC' } });
    if (!row) row = this.repo.create({});
    const r = row as any;

    if (dto.heading !== undefined) row.heading = String(dto.heading).trim().slice(0, 255);
    if (dto.heading_tag !== undefined && HEADING_TAGS.includes(String(dto.heading_tag))) {
      row.heading_tag = String(dto.heading_tag);
    }
    if (dto.content !== undefined) row.content = String(dto.content);

    for (const key of IMAGE_KEYS) {
      // Card heading + tag
      const headingField = `${key}_heading`;
      const tagField = `${key}_heading_tag`;
      if (dto[headingField] !== undefined) r[headingField] = String(dto[headingField]).trim().slice(0, 255);
      if (dto[tagField] !== undefined && HEADING_TAGS.includes(String(dto[tagField]))) {
        r[tagField] = String(dto[tagField]);
      }

      // Card sizes: '' / invalid => null (default look), otherwise clamped to min..max
      for (const [suffix, [min, max]] of Object.entries(SIZE_FIELDS)) {
        const field = `${key}_${suffix}`;
        if (dto[field] === undefined) continue;
        const raw = String(dto[field]).trim();
        const n = Number(raw);
        r[field] = raw === '' || !Number.isFinite(n) ? null : Math.min(max, Math.max(min, Math.round(n)));
      }

      // Card image + alt text
      const imageField = `${key}_image`;
      const altField = `${key}_image_alt`;
      if (dto[altField] !== undefined) r[altField] = String(dto[altField]).trim().slice(0, 255);

      const uploaded = files?.[imageField]?.[0];
      if (uploaded) {
        r[imageField] = basename(uploaded.path || uploaded.filename);
      } else if (String(dto[`reset_${imageField}`]) === 'true') {
        r[imageField] = null; // go back to the built-in default image
      }
    }

    await this.repo.save(row);
    return this.toResponse(row);
  }
}