// // import { Injectable, NotFoundException } from '@nestjs/common';
// import {
//   Injectable,
//   NotFoundException,
//   BadRequestException,
// } from '@nestjs/common';
// import { CreateCmsCityDto } from './dto/create-cms_city.dto';
// import { UpdateCmsCityDto } from './dto/update-cms_city.dto';
// import { InjectRepository } from '@nestjs/typeorm';
// import { CmsCity } from './entities/cms_city.entity';
// import { Repository } from 'typeorm';

// type CmsCityImageField =
//   | 'location_image'
//   | 'side_image'
//   | 'banner_image'
//   | 'mobile_banner_image'
//   | 'project_image_1'
//   | 'project_image_2'
//   | 'project_image_3'
//   | 'project_image_4'
//   | 'project_image_5'
//   | 'project_image_6';

// type CmsCityImagePaths = Partial<
//   Record<CmsCityImageField, string>
// >;

// @Injectable()
// export class CmsCityService {
//   constructor(
//     @InjectRepository(CmsCity)
//     private readonly cmsCityRepository: Repository<CmsCity>,
//   ) {}


//   private sanitizeHeadingStyles(raw: unknown) {
//     const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
//     const WEIGHTS = ['300', '400', '500', '600', '700', '800'];
//     const ALIGNS = ['left', 'center', 'right'];
//     const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
//     const num = (v: any, min: number, max: number, dp = 1) => {
//       if (v === '' || v === null || v === undefined) return null;
//       const n = Number(v);
//       if (!Number.isFinite(n)) return null;
//       const f = 10 ** dp;
//       return Math.round(Math.min(max, Math.max(min, n)) * f) / f;
//     };
//     const src: any = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
//     const headings: any = src.headings && typeof src.headings === 'object' ? src.headings : {};
//     return {
//       enabled: src.enabled === true,
//       headings: Object.fromEntries(
//         HEADINGS.map((key) => {
//           const h: any = headings[key] && typeof headings[key] === 'object' ? headings[key] : {};
//           const color = typeof h.color === 'string' ? h.color.trim() : '';
//           return [
//             key,
//             {
//               fontSizeDesktop: num(h.fontSizeDesktop, 10, 120),
//               fontSizeMobile: num(h.fontSizeMobile, 10, 120),
//               color: HEX.test(color) ? color : '',
//               fontWeight: WEIGHTS.includes(String(h.fontWeight ?? '')) ? String(h.fontWeight) : '',
//               textAlign: ALIGNS.includes(String(h.textAlign ?? '')) ? String(h.textAlign) : '',
//               marginTop: num(h.marginTop, 0, 120),
//               marginBottom: num(h.marginBottom, 0, 120),
//               lineHeight: num(h.lineHeight, 0.8, 3, 2),
//             },
//           ];
//         }),
//       ),
//     };
//   }

//   private parseCitySettings(
//   value?: string,
// ): Record<string, unknown> | null {
//   if (value === undefined || value === null || value.trim() === '') {
//     return null;
//   }

//   let parsed: unknown;

//   try {
//     parsed = JSON.parse(value);
//   } catch {
//     throw new BadRequestException(
//       'city_settings must contain valid JSON.',
//     );
//   }

//   if (
//     parsed === null ||
//     typeof parsed !== 'object' ||
//     Array.isArray(parsed)
//   ) {
//     throw new BadRequestException(
//       'city_settings must be a JSON object.',
//     );
//   }

//   // return parsed as Record<string, unknown>;
//   const settingsObject = parsed as Record<string, unknown>;
// if (settingsObject.headingStyles !== undefined) {
//   settingsObject.headingStyles = this.sanitizeHeadingStyles(settingsObject.headingStyles);
// }
// return settingsObject;
// }

//   // async create(createCmsCityDto: CreateCmsCityDto, location_image: string | null, side_image: string | null, banner_image: string | null) {
//   //   const cmsCity = this.cmsCityRepository.create({
//   //     ...createCmsCityDto,
//   //     location_image,
//   //     side_image,
//   //     banner_image,
//   //   });
//   //   return this.cmsCityRepository.save(cmsCity);
//   // }

//   async create(
//   createCmsCityDto: CreateCmsCityDto,
//   imagePaths: CmsCityImagePaths,
// ) {
//   const cmsCity = this.cmsCityRepository.create({
//     ...createCmsCityDto,

//     city_settings: this.parseCitySettings(
//       createCmsCityDto.city_settings,
//     ),

//     location_image: imagePaths.location_image ?? null,
//     side_image: imagePaths.side_image ?? null,
//     banner_image: imagePaths.banner_image ?? null,
//     mobile_banner_image: imagePaths.mobile_banner_image ?? null,

//     project_image_1: imagePaths.project_image_1 ?? null,
//     project_image_2: imagePaths.project_image_2 ?? null,
//     project_image_3: imagePaths.project_image_3 ?? null,
//     project_image_4: imagePaths.project_image_4 ?? null,
//     project_image_5: imagePaths.project_image_5 ?? null,
//     project_image_6: imagePaths.project_image_6 ?? null,
//   });

//   return this.cmsCityRepository.save(cmsCity);
// }

//   async findAll() {
//     const cities = await this.cmsCityRepository.find({ order: { id: 'DESC' } });
//     const baseUrl = `${process.env.BASE_URL}/uploads/city/`;

//     return cities.map(city => ({
//       ...city,
//       location_image: city.location_image ? `${baseUrl}${city.location_image}` : null,
//       side_image: city.side_image ? `${baseUrl}${city.side_image}` : null,
//       banner_image: city.banner_image ? `${baseUrl}${city.banner_image}` : null,

//       mobile_banner_image: city.mobile_banner_image
//   ? `${baseUrl}${city.mobile_banner_image}`
//   : null,

// project_image_1: city.project_image_1
//   ? `${baseUrl}${city.project_image_1}`
//   : null,

// project_image_2: city.project_image_2
//   ? `${baseUrl}${city.project_image_2}`
//   : null,

// project_image_3: city.project_image_3
//   ? `${baseUrl}${city.project_image_3}`
//   : null,

// project_image_4: city.project_image_4
//   ? `${baseUrl}${city.project_image_4}`
//   : null,

// project_image_5: city.project_image_5
//   ? `${baseUrl}${city.project_image_5}`
//   : null,

// project_image_6: city.project_image_6
//   ? `${baseUrl}${city.project_image_6}`
//   : null,
//     }));
//   }

//   async findOne(city_type: string) {
//     const city = await this.cmsCityRepository.findOneBy({ city_type });
//     if (!city) return null;

//     const baseUrl = `${process.env.BASE_URL}/uploads/city/`;
//     return {
//       ...city,
//       location_image: city.location_image ? `${baseUrl}${city.location_image}` : null,
//       side_image: city.side_image ? `${baseUrl}${city.side_image}` : null,
//       banner_image: city.banner_image ? `${baseUrl}${city.banner_image}` : null,

//       mobile_banner_image: city.mobile_banner_image
//   ? `${baseUrl}${city.mobile_banner_image}`
//   : null,

// project_image_1: city.project_image_1
//   ? `${baseUrl}${city.project_image_1}`
//   : null,

// project_image_2: city.project_image_2
//   ? `${baseUrl}${city.project_image_2}`
//   : null,

// project_image_3: city.project_image_3
//   ? `${baseUrl}${city.project_image_3}`
//   : null,

// project_image_4: city.project_image_4
//   ? `${baseUrl}${city.project_image_4}`
//   : null,

// project_image_5: city.project_image_5
//   ? `${baseUrl}${city.project_image_5}`
//   : null,

// project_image_6: city.project_image_6
//   ? `${baseUrl}${city.project_image_6}`
//   : null,
//     };
//   }

//   // async update(id: number, updateCmsCityDto: UpdateCmsCityDto, location_image: string | null, side_image: string | null, banner_image: string | null) {
//   //   const updateData: Partial<UpdateCmsCityDto & { location_image: string; side_image: string; banner_image: string; }> = {
//   //     ...updateCmsCityDto,
//   //   };

//   //   if (location_image) updateData.location_image = location_image;
//   //   if (side_image) updateData.side_image = side_image;
//   //   if (banner_image) updateData.banner_image = banner_image;

//   //   await this.cmsCityRepository.update(id, updateData);
//   //   return this.cmsCityRepository.findOneBy({ id });
//   // }

//   async update(
//   id: number,
//   updateCmsCityDto: UpdateCmsCityDto,
//   imagePaths: CmsCityImagePaths,
// ) {
//   const { city_settings, ...dtoFields } = updateCmsCityDto;

//   const updateData: Partial<CmsCity> = {
//     ...dtoFields,
//     ...imagePaths,
//   };

//   if (city_settings !== undefined) {
//     updateData.city_settings =
//       this.parseCitySettings(city_settings);
//   }

//   await this.cmsCityRepository.update(id, updateData);

//   return this.cmsCityRepository.findOneBy({ id });
// }

//   async updateSeoContent(id: number, seo_content: any) {
//     const cityData = await this.cmsCityRepository.findOneBy({ id });
//     if (!cityData) throw new Error(`City with id ${id} not found`);

//     await this.cmsCityRepository.update(id, { seo_content });
//     return { message: `SEO content updated` };
//   }

//   async duplicate(id: number) {
//     const existingCity = await this.cmsCityRepository.findOneBy({ id });
//     if (!existingCity) {
//       throw new NotFoundException(`City with ID ${id} not found`);
//     }

//     const newCityData = this.cmsCityRepository.create({
//       ...existingCity,
//       id: undefined, 
//       city_type: `${existingCity.city_type}-copy-${Date.now()}`,
//       main_title: `${existingCity.main_title} (Copy)`,
//     });
    
//     return await this.cmsCityRepository.save(newCityData);
//   }

//   remove(id: number) {
//     return this.cmsCityRepository.delete(id);
//   }
// }



// import { Injectable, NotFoundException } from '@nestjs/common';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { SeoTag } from '../seo_tag/entities/seo_tag.entity';
import { canPublishCmsContent, ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
import { Role } from '../auth/enums/role.enum';
import { CreateCmsCityDto } from './dto/create-cms_city.dto';
import { UpdateCmsCityDto } from './dto/update-cms_city.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CmsCity } from './entities/cms_city.entity';
import { In, Repository } from 'typeorm';

type CmsCityImageField =
  | 'location_image'
  | 'side_image'
  | 'banner_image'
  | 'mobile_banner_image'
  | 'project_image_1'
  | 'project_image_2'
  | 'project_image_3'
  | 'project_image_4'
  | 'project_image_5'
  | 'project_image_6';

type CmsCityImagePaths = Partial<
  Record<CmsCityImageField, string>
>;

// Keep in step with cityUrlMap in the frontend (src/utils/cityRoutes.js)
const CITY_PATHS: Record<string, string> = {
  noida: '/interior-designers-in-noida',
  greater_noida: '/interior-designers-in-greater-noida',
  delhi: '/interior-designers-in-delhi',
  gurugram: '/interior-designers-in-gurgaon',
  faridabad: '/best-interior-designers-in-faridabad',
  ghaziabad: '/interior-designers-in-ghaziabad',
  manesar: '/interior-designers-in-manesar',
  dwarka: '/interior-designers-in-dwarka',
};

@Injectable()
export class CmsCityService {
  constructor(
    @InjectRepository(CmsCity)
    private readonly cmsCityRepository: Repository<CmsCity>,
  ) {}


  private sanitizeHeadingStyles(raw: unknown) {
    const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
    const WEIGHTS = ['300', '400', '500', '600', '700', '800'];
    const ALIGNS = ['left', 'center', 'right'];
    const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
    const num = (v: any, min: number, max: number, dp = 1) => {
      if (v === '' || v === null || v === undefined) return null;
      const n = Number(v);
      if (!Number.isFinite(n)) return null;
      const f = 10 ** dp;
      return Math.round(Math.min(max, Math.max(min, n)) * f) / f;
    };
    const src: any = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const headings: any = src.headings && typeof src.headings === 'object' ? src.headings : {};
    return {
      enabled: src.enabled === true,
      headings: Object.fromEntries(
        HEADINGS.map((key) => {
          const h: any = headings[key] && typeof headings[key] === 'object' ? headings[key] : {};
          const color = typeof h.color === 'string' ? h.color.trim() : '';
          return [
            key,
            {
              fontSizeDesktop: num(h.fontSizeDesktop, 10, 120),
              fontSizeMobile: num(h.fontSizeMobile, 10, 120),
              color: HEX.test(color) ? color : '',
              fontWeight: WEIGHTS.includes(String(h.fontWeight ?? '')) ? String(h.fontWeight) : '',
              textAlign: ALIGNS.includes(String(h.textAlign ?? '')) ? String(h.textAlign) : '',
              marginTop: num(h.marginTop, 0, 120),
              marginBottom: num(h.marginBottom, 0, 120),
              lineHeight: num(h.lineHeight, 0.8, 3, 2),
            },
          ];
        }),
      ),
    };
  }

  private parseCitySettings(
  value?: string,
): Record<string, unknown> | null {
  if (value === undefined || value === null || value.trim() === '') {
    return null;
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(value);
  } catch {
    throw new BadRequestException(
      'city_settings must contain valid JSON.',
    );
  }

  if (
    parsed === null ||
    typeof parsed !== 'object' ||
    Array.isArray(parsed)
  ) {
    throw new BadRequestException(
      'city_settings must be a JSON object.',
    );
  }

  // return parsed as Record<string, unknown>;
  const settingsObject = parsed as Record<string, unknown>;
if (settingsObject.headingStyles !== undefined) {
  settingsObject.headingStyles = this.sanitizeHeadingStyles(settingsObject.headingStyles);
}
return settingsObject;
}

  // async create(createCmsCityDto: CreateCmsCityDto, location_image: string | null, side_image: string | null, banner_image: string | null) {
  //   const cmsCity = this.cmsCityRepository.create({
  //     ...createCmsCityDto,
  //     location_image,
  //     side_image,
  //     banner_image,
  //   });
  //   return this.cmsCityRepository.save(cmsCity);
  // }

  private async ensureCityTypeIsFree(cityType: string, ignoreId?: number) {
    // withDeleted: a city in the Trash keeps its URL so it can be restored safely
    const existing = await this.cmsCityRepository.findOne({
      where: { city_type: cityType },
      withDeleted: true,
    });
    if (existing && existing.id !== ignoreId) {
      throw new ConflictException(
        existing.deleted_at
          ? `City type "${cityType}" is in the Trash. Restore it or delete it permanently first.`
          : `City type "${cityType}" already exists.`,
      );
    }
  }

  async create(
  createCmsCityDto: CreateCmsCityDto,
  imagePaths: CmsCityImagePaths,
  user?: any,
) {
  const cityType = String(createCmsCityDto.city_type || '').trim().toLowerCase();
  if (!/^[a-z0-9]+([_-][a-z0-9]+)*$/.test(cityType)) {
    throw new BadRequestException('City type can use only letters, numbers, "-" and "_" (e.g. new-delhi).');
  }
  await this.ensureCityTypeIsFree(cityType);

  const { status, deleted_at, deleted_by, id, ...dtoFields } = createCmsCityDto as any;
  const cmsCity = this.cmsCityRepository.create({
    ...(dtoFields as CreateCmsCityDto),
    city_type: cityType,
    main_description: createCmsCityDto.main_description ?? '',
    side_title: createCmsCityDto.side_title ?? '',
    side_description: createCmsCityDto.side_description ?? '',
    status: canPublishCmsContent(user) ? 'Published' : 'Draft',

    city_settings: this.parseCitySettings(
      createCmsCityDto.city_settings,
    ),

    location_image: imagePaths.location_image ?? null,
    side_image: imagePaths.side_image ?? null,
    banner_image: imagePaths.banner_image ?? null,
    mobile_banner_image: imagePaths.mobile_banner_image ?? null,

    project_image_1: imagePaths.project_image_1 ?? null,
    project_image_2: imagePaths.project_image_2 ?? null,
    project_image_3: imagePaths.project_image_3 ?? null,
    project_image_4: imagePaths.project_image_4 ?? null,
    project_image_5: imagePaths.project_image_5 ?? null,
    project_image_6: imagePaths.project_image_6 ?? null,
  });

  return this.cmsCityRepository.save(cmsCity);
}

  private withImageUrls(city: CmsCity) {
    const baseUrl = `${process.env.BASE_URL}/uploads/city/`;
    const url = (file: string | null) => (file ? `${baseUrl}${file}` : null);
    return {
      ...city,
      location_image: url(city.location_image),
      side_image: url(city.side_image),
      banner_image: url(city.banner_image),
      mobile_banner_image: url(city.mobile_banner_image),
      project_image_1: url(city.project_image_1),
      project_image_2: url(city.project_image_2),
      project_image_3: url(city.project_image_3),
      project_image_4: url(city.project_image_4),
      project_image_5: url(city.project_image_5),
      project_image_6: url(city.project_image_6),
    };
  }

  /** Website: published cities only (trashed rows are excluded by TypeORM). */
  async findAll() {
    const cities = await this.cmsCityRepository.find({ where: { status: 'Published' }, order: { id: 'DESC' } });
    return cities.map((city) => this.withImageUrls(city));
  }

  /** CMS: published and draft cities. */
  async findAllForCms() {
    const cities = await this.cmsCityRepository.find({ order: { id: 'DESC' } });
    return cities.map((city) => this.withImageUrls(city));
  }

  async findOne(city_type: string) {
    const city = await this.cmsCityRepository.findOneBy({ city_type, status: 'Published' });
    return city ? this.withImageUrls(city) : null;
  }

  async update(
  id: number,
  updateCmsCityDto: UpdateCmsCityDto,
  imagePaths: CmsCityImagePaths,
) {
  const { city_settings, status, deleted_at, deleted_by, id: _id, ...dtoFields } = updateCmsCityDto as any;
  const current = await this.cmsCityRepository.findOneBy({ id });
  if (!current) throw new NotFoundException(`City with ID ${id} not found`);
  if (dtoFields.city_type && dtoFields.city_type !== current.city_type) {
    await this.ensureCityTypeIsFree(dtoFields.city_type, id);
  }

  const updateData: Partial<CmsCity> = {
    ...dtoFields,
    ...imagePaths,
  };

  if (city_settings !== undefined) {
    updateData.city_settings =
      this.parseCitySettings(city_settings);
  }

  await this.cmsCityRepository.update(id, updateData);

  return this.cmsCityRepository.findOneBy({ id });
}

  async updateSeoContent(id: number, seo_content: any) {
    const cityData = await this.cmsCityRepository.findOneBy({ id });
    if (!cityData) throw new Error(`City with id ${id} not found`);

    await this.cmsCityRepository.update(id, { seo_content });
    return { message: `SEO content updated` };
  }

  async duplicate(id: number) {
    const existingCity = await this.cmsCityRepository.findOneBy({ id });
    if (!existingCity) {
      throw new NotFoundException(`City with ID ${id} not found`);
    }

    const newCityData = this.cmsCityRepository.create({
      ...existingCity,
      id: undefined, 
      city_type: `${existingCity.city_type}-copy-${Date.now()}`,
      main_title: `${existingCity.main_title} (Copy)`,
      status: 'Draft',
    });
    
    return await this.cmsCityRepository.save(newCityData);
  }

  /** Moves the city to Trash. */
  async remove(id: number, user?: any) {
    ensureCmsDeletePermission(user);
    const city = await this.cmsCityRepository.findOneBy({ id });
    if (!city) throw new NotFoundException(`City with ID ${id} not found`);
    await this.cmsCityRepository.update(id, { deleted_by: user?.username ?? null });
    await this.cmsCityRepository.softDelete(id);
    return { message: `"${city.main_title}" moved to Trash.` };
  }

  /** Bulk actions, same rules as custom pages. City URLs and canonicals are never overwritten. */
  async bulkAction(body: any, user?: any) {
    const ids: number[] = Array.isArray(body?.ids)
      ? Array.from(new Set<number>(body.ids.map((value: any) => Number(value))))
      : [];
    if (!ids.length || ids.length > 500 || ids.some((id) => !Number.isSafeInteger(id) || id <= 0)) {
      throw new BadRequestException('Select between 1 and 500 valid cities.');
    }

    const action = String(body?.action || '').trim().toLowerCase();
    const role = String(user?.role || '').toLowerCase();
    if (role === Role.SEO.toLowerCase() && action !== 'seo') {
      throw new ForbiddenException('SEO users can only apply bulk SEO updates to cities.');
    }

    const cities = await this.cmsCityRepository.find({ where: { id: In(ids) } });
    if (cities.length !== ids.length) {
      throw new NotFoundException('One or more selected cities no longer exist. Refresh and try again.');
    }

    if (action === 'publish' || action === 'unpublish') {
      if (!canPublishCmsContent(user)) {
        throw new ForbiddenException('You do not have permission to publish or unpublish cities.');
      }
      await this.cmsCityRepository.update({ id: In(ids) }, { status: action === 'publish' ? 'Published' : 'Draft' });
      return { message: `${cities.length} city page(s) ${action === 'publish' ? 'published' : 'unpublished'}.`, affected: cities.length };
    }

    if (action === 'trash') {
      ensureCmsDeletePermission(user);
      await this.cmsCityRepository.update({ id: In(ids) }, { deleted_by: user?.username ?? null });
      await this.cmsCityRepository.softDelete({ id: In(ids) });
      return { message: `${cities.length} city page(s) moved to Trash.`, affected: cities.length };
    }

    if (action === 'seo') {
      await this.bulkUpdateSeo(cities, body?.seo, user);
      return { message: `SEO fields updated for ${cities.length} city page(s).`, affected: cities.length };
    }

    throw new BadRequestException('Unsupported bulk action for cities.');
  }

  private async bulkUpdateSeo(cities: CmsCity[], seo: any, user?: any) {
    const input = seo && typeof seo === 'object' ? seo : {};
    const fields: Record<string, any> = {};
    for (const key of ['meta_title', 'meta_description', 'keywords', 'meta_robots', 'og_title', 'og_description', 'og_image', 'sitemap_change_frequency']) {
      if (typeof input[key] === 'string' && input[key].trim() !== '') fields[key] = input[key].trim();
    }
    if (typeof input.include_in_sitemap === 'boolean') fields.include_in_sitemap = input.include_in_sitemap;
    if (input.sitemap_priority !== undefined && input.sitemap_priority !== '') {
      const priority = Number(input.sitemap_priority);
      if (!Number.isFinite(priority) || priority < 0 || priority > 1) throw new BadRequestException('Sitemap priority must be between 0 and 1.');
      fields.sitemap_priority = priority.toFixed(1);
    }
    if (!Object.keys(fields).length) throw new BadRequestException('Enter at least one SEO field to update.');
    if (fields.meta_title?.length > 65) throw new BadRequestException('Meta title must be 65 characters or less.');
    if (fields.meta_description?.length > 160) throw new BadRequestException('Meta description must be 160 characters or less.');
    if (fields.og_title?.length > 65) throw new BadRequestException('OG title must be 65 characters or less.');
    if (fields.og_description?.length > 200) throw new BadRequestException('OG description must be 200 characters or less.');

    const seoRepo = this.cmsCityRepository.manager.getRepository(SeoTag);
    const canPublish = canPublishCmsContent(user);

    for (const city of cities) {
      const before: any = { ...(city.seo_content || {}) };
      const legacy: any = { ...before };
      for (const [key, value] of Object.entries(fields)) {
        if (key === 'meta_robots') {
          const [indexRule = 'index', followRule = 'follow'] = String(value).split(',').map((v) => v.trim().toLowerCase());
          legacy.meta_robots_index = indexRule;
          legacy.meta_robots_follow = followRule;
        } else {
          legacy[key === 'keywords' ? 'meta_keywords' : key] = value;
        }
      }
      await this.cmsCityRepository.update(city.id, { seo_content: legacy });

      // The website reads seo_tag first, so update it too
      const type = city.city_type;
      const path = CITY_PATHS[type] || `/interior-designers-in-${type}`;
      const paths = [path, `/services-detail/${type}`];
      const candidates = paths.flatMap((p) => [p, p.slice(1), `https://hcinterior.in${p}`]);
      const tags = await seoRepo.find({ where: candidates.map((page_name) => ({ page_name })) });
      const tagFields: Record<string, any> = { ...fields };
      if (!canPublish) tagFields.status = 'inactive';

      if (tags.length) {
        tags.forEach((tag) => Object.assign(tag, tagFields));
        await seoRepo.save(tags);
      } else {
        // New row: carry over the city's existing SEO so untouched fields are not lost
        await seoRepo.save(seoRepo.create({
          page_name: path,
          meta_title: before.meta_title,
          meta_description: before.meta_description,
          keywords: before.meta_keywords,
          canonical_url: before.canonical_url,
          meta_robots: `${before.meta_robots_index || 'index'}, ${before.meta_robots_follow || 'follow'}`,
          og_title: before.og_title,
          og_description: before.og_description,
          og_image: before.og_image,
          status: canPublish ? 'active' : 'inactive',
          ...tagFields,
        }));
      }
    }
  }
}