// import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { LandingReplica } from './landing-replica.entity';
// import { CmsLandingPage } from '../cms-landing-page/cms-landing-page.entity';
// import { EstimatorHomePageService } from '../estimator-home-page/estimator-home-page.service';
// import { CreateLandingReplicaDto, UpdateLandingReplicaDto } from './dto/landing-replica.dto';

// export const DEFAULT_PHONE = '7303860818';
// export const SLUG_SUFFIX = 'delhi-ncr';
// const ORIGINAL_DREAM_KEY = 'design-your-dream-space';

// // Top-level URLs that already belong to the website. A replica can never take one of these.
// const RESERVED_SLUGS = new Set<string>(['404','about-us','api','award-gallery','awards','blog','blog-detail','blogs','cancelletion-policy','career','cms','common','components','contact','contact-us-form','content','creating-the-home-of-your-dreams','dashboard','design-idea','design-your-dream-space','designer-choice','estimator-for-home','exclusive-design','experience-center','experience-center-faridabad','experience-center-gurugram','experience-center-new-delhi','experience-center-noida','experience-center-noida-extension','experience-form','faq','fullimage','furniture','gallery','gallery-inner','home','home-interior','how-its-works','interior-designers-in-faridabad','interior-designs-from-the-future','interior-inner','job-application','layouts','leads','letest-video-project','living-room','login','luxury-projects','manage-job','p','portfolio','privacy-policy','product','product-form','productss-old','profile','project','queries','queries-form','rattan','ready-togo-design','reallife-portfolio','reclaimed-wood','refer-and-earn','register','residential-projects','robots.txt','services','services-detail','slider','spacesaving-furniture','suhail','sustainable-furniture','team','term-and-condition','thank-you','thankyou','user-queries','useraddress','useref','users','videos','wallpaper','warranty-assurance','what-we-offer', 'cms', 'api', 'dashboard', '_next', 'images', 'landing-replica', 'sitemap.xml', 'robots.txt']);

// @Injectable()
// export class LandingReplicaService {
//   constructor(
//     @InjectRepository(LandingReplica) private readonly repo: Repository<LandingReplica>,
//     @InjectRepository(CmsLandingPage) private readonly pageRepo: Repository<CmsLandingPage>,
//     private readonly estimatorService: EstimatorHomePageService,
//   ) {}

//   // ---------- helpers ----------
//   private normalizePhone(value: string | undefined | null, label = 'Phone'): string {
//     let digits = String(value ?? '').replace(/\D/g, '');
//     if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
//     if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
//     if (!/^[6-9]\d{9}$/.test(digits)) {
//       throw new BadRequestException(`${label} must be a valid 10-digit Indian mobile number.`);
//     }
//     return digits;
//   }

//   private normalizeSlug(value: string): string {
//     const slug = String(value ?? '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
//     if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
//       throw new BadRequestException('Slug may only contain lowercase letters, numbers and single hyphens (e.g. design-your-dream-space-delhi-ncr).');
//     }
//     if (slug.length > 160) throw new BadRequestException('Slug is too long.');
//     if (RESERVED_SLUGS.has(slug)) {
//       throw new BadRequestException(`"${slug}" is already used by the website. Choose a different slug.`);
//     }
//     return slug;
//   }

//   private async assertSlugFree(slug: string, ignoreId?: number) {
//     const clash = await this.repo.findOne({ where: { slug } });
//     if (clash && clash.id !== ignoreId) throw new ConflictException(`Slug "${slug}" is already used by another replica.`);
//   }

//   // ---------- public ----------
//   async activeSlugs() {
//     const rows = await this.repo.find({ where: { is_active: true }, select: ['slug', 'source_page'] });
//     return rows.map((r) => ({ slug: r.slug, source_page: r.source_page }));
//   }

//   async findPublicBySlug(slug: string) {
//     const row = await this.repo.findOne({ where: { slug: String(slug).toLowerCase(), is_active: true } });
//     if (!row) throw new NotFoundException('Replica not found');
//     let pageContent: Record<string, any> | null = null;
//     if (row.source_page === ORIGINAL_DREAM_KEY && row.content_key) {
//       const page = await this.pageRepo.findOne({ where: { page_key: row.content_key } });
//       pageContent = page?.content ?? null;
//     }
//     return { ...row, page_content: pageContent };
//   }

//   // ---------- admin ----------
//   list() {
//     return this.repo.find({ order: { id: 'DESC' } });
//   }

//   async findOne(id: number) {
//     const row = await this.repo.findOne({ where: { id } });
//     if (!row) throw new NotFoundException('Replica not found');
//     return row;
//   }

//   async create(dto: CreateLandingReplicaDto) {
//     const slugBase = `${dto.source_page}-${SLUG_SUFFIX}`;
//     let slug: string;
//     if (dto.slug && dto.slug.trim()) {
//       slug = this.normalizeSlug(dto.slug);
//       await this.assertSlugFree(slug);
//     } else {
//       slug = this.normalizeSlug(slugBase);
//       for (let n = 2; await this.repo.findOne({ where: { slug } }); n += 1) slug = `${slugBase}-${n}`;
//     }
//     const phone = this.normalizePhone(dto.phone || DEFAULT_PHONE);

//     const saved = await this.repo.save(
//       this.repo.create({
//         source_page: dto.source_page,
//         name: (dto.name || '').trim() || (dto.source_page === ORIGINAL_DREAM_KEY ? 'Design Your Dream Space - Delhi NCR' : 'Estimator For Home - Delhi NCR'),
//         slug,
//         phone,
//         whatsapp: phone,
//         noindex: false,
//         is_active: true,
//         head_code: null,
//         body_code: null,
//       }),
//     );

//     // Copy the ORIGINAL's current content into this replica (read-only on the original).
//     if (dto.source_page === ORIGINAL_DREAM_KEY) {
//       const original = await this.pageRepo.findOne({ where: { page_key: ORIGINAL_DREAM_KEY } });
//       const key = `replica-${saved.id}`;
//       await this.pageRepo.save(this.pageRepo.create({ page_key: key, content: original?.content ?? null }));
//       saved.content_key = key;
//     } else {
//       saved.content = (await this.estimatorService.getSettings()) as Record<string, any>;
//     }
//     return this.repo.save(saved);
//   }

//   async update(id: number, dto: UpdateLandingReplicaDto) {
//     const row = await this.findOne(id);
//     if (dto.slug !== undefined) {
//       const slug = this.normalizeSlug(dto.slug);
//       await this.assertSlugFree(slug, id);
//       row.slug = slug;
//     }
//     if (dto.phone !== undefined) row.phone = this.normalizePhone(dto.phone, 'Phone');
//     if (dto.whatsapp !== undefined) row.whatsapp = dto.whatsapp.trim() ? this.normalizePhone(dto.whatsapp, 'WhatsApp number') : row.phone;
//     if (dto.name !== undefined && dto.name.trim()) row.name = dto.name.trim();
//     if (dto.meta_title !== undefined) row.meta_title = dto.meta_title.trim() || null;
//     if (dto.meta_description !== undefined) row.meta_description = dto.meta_description.trim() || null;
//     if (dto.noindex !== undefined) row.noindex = dto.noindex;
//     if (dto.is_active !== undefined) row.is_active = dto.is_active;
//     if (dto.head_code !== undefined) row.head_code = dto.head_code.trim() || null;
//     if (dto.body_code !== undefined) row.body_code = dto.body_code.trim() || null;
//     if (dto.content !== undefined) {
//       if (row.source_page !== 'estimator-for-home') throw new BadRequestException('Content of this replica is edited in its own page editor.');
//       row.content = dto.content;
//     }
//     return this.repo.save(row);
//   }

//   async remove(id: number) {
//     const row = await this.findOne(id);
//     if (row.content_key) await this.pageRepo.delete({ page_key: row.content_key });
//     await this.repo.delete({ id });
//     return { deleted: true };
//   }
// }




import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LandingReplica } from './landing-replica.entity';
import { CmsLandingPage } from '../cms-landing-page/cms-landing-page.entity';
import { EstimatorHomePageService } from '../estimator-home-page/estimator-home-page.service';
import { CreateLandingReplicaDto, UpdateLandingReplicaDto } from './dto/landing-replica.dto';
import { ThankYouReplica } from '../thank-you-replica/thank-you-replica.entity';

export const DEFAULT_PHONE = '7303860818';
export const SLUG_SUFFIX = 'delhi-ncr';
const ORIGINAL_DREAM_KEY = 'design-your-dream-space';

// Top-level URLs that already belong to the website. A replica can never take one of these.
export const RESERVED_SLUGS = new Set<string>(['404','about-us','api','award-gallery','awards','blog','blog-detail','blogs','cancelletion-policy','career','cms','common','components','contact','contact-us-form','content','creating-the-home-of-your-dreams','dashboard','design-idea','design-your-dream-space','designer-choice','estimator-for-home','exclusive-design','experience-center','experience-center-faridabad','experience-center-gurugram','experience-center-new-delhi','experience-center-noida','experience-center-noida-extension','experience-form','faq','fullimage','furniture','gallery','gallery-inner','home','home-interior','how-its-works','interior-designers-in-faridabad','interior-designs-from-the-future','interior-inner','job-application','layouts','leads','letest-video-project','living-room','login','luxury-projects','manage-job','p','portfolio','privacy-policy','product','product-form','productss-old','profile','project','queries','queries-form','rattan','ready-togo-design','reallife-portfolio','reclaimed-wood','refer-and-earn','register','residential-projects','robots.txt','services','services-detail','slider','spacesaving-furniture','suhail','sustainable-furniture','team','term-and-condition','thank-you','thankyou','user-queries','useraddress','useref','users','videos','wallpaper','warranty-assurance','what-we-offer', 'cms', 'api', 'dashboard', '_next', 'images', 'landing-replica', 'sitemap.xml', 'robots.txt', 'thank-you-replica']);

@Injectable()
export class LandingReplicaService {
  constructor(
    @InjectRepository(LandingReplica) private readonly repo: Repository<LandingReplica>,
    @InjectRepository(CmsLandingPage) private readonly pageRepo: Repository<CmsLandingPage>,
    private readonly estimatorService: EstimatorHomePageService,

    @InjectRepository(ThankYouReplica)
private readonly thankYouRepo: Repository<ThankYouReplica>,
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
      throw new BadRequestException('Slug may only contain lowercase letters, numbers and single hyphens (e.g. design-your-dream-space-delhi-ncr).');
    }
    if (slug.length > 160) throw new BadRequestException('Slug is too long.');
    if (RESERVED_SLUGS.has(slug)) {
      throw new BadRequestException(`"${slug}" is already used by the website. Choose a different slug.`);
    }
    return slug;
  }

  // private async assertSlugFree(slug: string, ignoreId?: number) {
  //   const clash = await this.repo.findOne({ where: { slug } });
  //   if (clash && clash.id !== ignoreId) throw new ConflictException(`Slug "${slug}" is already used by another replica.`);
  // }

  private async assertSlugFree(slug: string, ignoreId?: number) {
  const landingClash = await this.repo.findOne({
    where: { slug }
  });

  if (landingClash && landingClash.id !== ignoreId) {
    throw new ConflictException(
      `Slug "${slug}" is already used by another landing page replica.`
    );
  }

  const thankYouClash = await this.thankYouRepo.findOne({
    where: { slug }
  });

  if (thankYouClash) {
    throw new ConflictException(
      `Slug "${slug}" is already used by a thank-you page replica.`
    );
  }
}

  private normalizeRedirectUrl(value: string | undefined | null): string | null {
  const url = String(value ?? '').trim();
  if (!url) return null;
  if (url.length > 500) throw new BadRequestException('Thank-you redirect URL is too long.');
  const internal = /^\/(?!\/)[^\s]*$/.test(url);
  const external = /^https?:\/\/[^\s]+$/i.test(url);
  if (!internal && !external) {
    throw new BadRequestException('Thank-you redirect URL must start with "/" (e.g. /thank-you) or be a full http(s) URL.');
  }
  return url;
}

  // ---------- public ----------
  async activeSlugs() {
    const rows = await this.repo.find({ where: { is_active: true }, select: ['slug', 'source_page'] });
    return rows.map((r) => ({ slug: r.slug, source_page: r.source_page }));
  }

  async findPublicBySlug(slug: string) {
    const row = await this.repo.findOne({ where: { slug: String(slug).toLowerCase(), is_active: true } });
    if (!row) throw new NotFoundException('Replica not found');
    let pageContent: Record<string, any> | null = null;
    if (row.source_page === ORIGINAL_DREAM_KEY && row.content_key) {
      const page = await this.pageRepo.findOne({ where: { page_key: row.content_key } });
      pageContent = page?.content ?? null;
    }
    return { ...row, page_content: pageContent };
  }

  // ---------- admin ----------
  list() {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number) {
    const row = await this.repo.findOne({ where: { id } });
    if (!row) throw new NotFoundException('Replica not found');
    return row;
  }

  async create(dto: CreateLandingReplicaDto) {
    const slugBase = `${dto.source_page}-${SLUG_SUFFIX}`;
    let slug: string;
    if (dto.slug && dto.slug.trim()) {
      slug = this.normalizeSlug(dto.slug);
      await this.assertSlugFree(slug);
    } else {
      slug = this.normalizeSlug(slugBase);
      // for (let n = 2; await this.repo.findOne({ where: { slug } }); n += 1) slug = `${slugBase}-${n}`;

      for (let n = 2; ; n += 1) {
  const [landingClash, thankYouClash] = await Promise.all([
    this.repo.findOne({ where: { slug } }),
    this.thankYouRepo.findOne({ where: { slug } }),
  ]);

  if (!landingClash && !thankYouClash) break;

  slug = `${slugBase}-${n}`;
}
    }
    const phone = this.normalizePhone(dto.phone || DEFAULT_PHONE);

    const saved = await this.repo.save(
      this.repo.create({
        source_page: dto.source_page,
        name: (dto.name || '').trim() || (dto.source_page === ORIGINAL_DREAM_KEY ? 'Design Your Dream Space - Delhi NCR' : 'Estimator For Home - Delhi NCR'),
        slug,
        phone,
        whatsapp: phone,
        noindex: false,
        is_active: true,
        head_code: null,
        body_code: null,
        google_analytics_enabled: false,
        google_analytics_code: null,
        meta_pixel_enabled: false,
        meta_pixel_code: null,
        conversion_api_enabled: false,
        conversion_api_code: null,
        thank_you_redirect_url: null,
      }),
    );

    // Copy the ORIGINAL's current content into this replica (read-only on the original).
    if (dto.source_page === ORIGINAL_DREAM_KEY) {
      const original = await this.pageRepo.findOne({ where: { page_key: ORIGINAL_DREAM_KEY } });
      const key = `replica-${saved.id}`;
      await this.pageRepo.save(this.pageRepo.create({ page_key: key, content: original?.content ?? null }));
      saved.content_key = key;
    } else {
      saved.content = (await this.estimatorService.getSettings()) as Record<string, any>;
    }
    return this.repo.save(saved);
  }

  async update(id: number, dto: UpdateLandingReplicaDto) {
    const row = await this.findOne(id);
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
    if (dto.thank_you_redirect_url !== undefined) row.thank_you_redirect_url = this.normalizeRedirectUrl(dto.thank_you_redirect_url);
    if (dto.content !== undefined) {
      if (row.source_page !== 'estimator-for-home') throw new BadRequestException('Content of this replica is edited in its own page editor.');
      row.content = dto.content;
    }
    return this.repo.save(row);
  }

  async remove(id: number) {
    const row = await this.findOne(id);
    if (row.content_key) await this.pageRepo.delete({ page_key: row.content_key });
    await this.repo.delete({ id });
    return { deleted: true };
  }
}
