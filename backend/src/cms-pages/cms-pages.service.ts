// import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { CmsPage } from './entities/cms-page.entity';
// import { CreateCmsPageDto } from './dto/create-cms-page.dto';
// import { CmsStatus } from '../auth/enums/cms-status.enum';
// import {
//     canPublishCmsContent,
//     resolvePublishStatus,
// } from '../auth/utils/cms-access.util';

// import { assertUrlAvailable, normalizeSlug } from '../url-check/url-check.util';

// @Injectable()
// export class CmsPagesService {
//     constructor(
//         @InjectRepository(CmsPage)
//         private readonly cmsPageRepository: Repository<CmsPage>,
//     ) {}

//     // 🌟 Added 'user' parameter to check roles
//     async create(createCmsPageDto: CreateCmsPageDto, user?: any) {
//         const safeDto = {
//             ...createCmsPageDto,
//             status: resolvePublishStatus(createCmsPageDto.status || CmsStatus.Draft, user),
//         };

//         const newPage = this.cmsPageRepository.create(safeDto);
//         return await this.cmsPageRepository.save(newPage);
//     }

//     // 🆕 ISOLATED: Turns an uploaded filename into the URL the frontend stores
//     // in formData.banner_image. Does not touch create/update/read logic.
//     buildBannerImageUrl(filename?: string) {
//         if (!filename) {
//             throw new BadRequestException('No banner image file was uploaded');
//         }
//         const baseUrl = `${process.env.BASE_URL}/uploads/cms-content/`;
//         return { filename, url: `${baseUrl}${filename}` };
//     }

//     async findAll() {
//         return await this.cmsPageRepository.find({
//             where: { status: CmsStatus.Published },
//             order: { created_at: 'DESC' }
//         });
//     }

//     async findAllForCms() {
//         return await this.cmsPageRepository.find({
//             order: { created_at: 'DESC' }
//         });
//     }

//     async findOne(id: number) {
//         const page = await this.cmsPageRepository.findOne({ where: { id } });
//         if (!page) {
//             throw new NotFoundException(`Page with ID ${id} not found`);
//         }
//         return page;
//     }

//     // 🌟 Added 'user' parameter to check roles
//     async update(id: number, updateData: any, user?: any) {
//         const page = await this.findOne(id);
//         const safeUpdateData = { ...updateData };

//         if (safeUpdateData.status !== undefined) {
//             safeUpdateData.status = resolvePublishStatus(safeUpdateData.status, user);
//         }

//         Object.assign(page, safeUpdateData);
//         return await this.cmsPageRepository.save(page);
//     }

//     // async updateSeoContent(id: number, seo_content: any, user?: any) {
//     //     const page = await this.findOne(id);
        
//     //     page.seo_content = seo_content;

//        async updateSeoContent(id: number, seo_content: any, user?: any) {
//         const page = await this.findOne(id);

//         // Duplicate URL guard: only when the slug is being changed to something new
//         const nextSlug = normalizeSlug(seo_content?.slug, 'page');
//         const currentSlug = normalizeSlug((page.seo_content as any)?.slug, 'page');
//         if (nextSlug && nextSlug !== currentSlug) {
//             await assertUrlAvailable(this.cmsPageRepository.manager, 'page', nextSlug, id);
//         }

//         page.seo_content = seo_content;
//         if (!canPublishCmsContent(user) && page.status === CmsStatus.Published) {
//             page.status = CmsStatus.Pending;
//         }
//         return await this.cmsPageRepository.save(page);
//     }

//     async findBySlug(slug: string) {
//         const pages = await this.cmsPageRepository.find({ where: { status: CmsStatus.Published } });
//         const page = pages.find(p => p.seo_content && p.seo_content.slug === slug);
        
//         if (!page) {
//             throw new NotFoundException(`Published page with slug ${slug} not found`);
//         }
//         return page;
//     }

//     async duplicate(id: number) {
//         const originalPage = await this.findOne(id);
        
//         const duplicateData = {
//             ...originalPage,
//             title: `${originalPage.title} (Copy)`,
//             status: CmsStatus.Draft,
//             id: undefined, 
//             seo_content: null, 
//             created_at: undefined,
//             updated_at: undefined,
//         };

//         const newPage = this.cmsPageRepository.create(duplicateData);
//         return await this.cmsPageRepository.save(newPage);
//     }

//     // async remove(id: number) {
//     //     const page = await this.findOne(id);
//     //     return await this.cmsPageRepository.remove(page);
//     // }


//     async remove(id: number, user?: any) {
//         const page = await this.findOne(id);
//         await this.cmsPageRepository.update(id, { deleted_by: user?.username ?? null });
//         await this.cmsPageRepository.softDelete(id);
//         return page;
//     }
// }




import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CmsPage } from './entities/cms-page.entity';
import { CreateCmsPageDto } from './dto/create-cms-page.dto';
import { CmsStatus } from '../auth/enums/cms-status.enum';
import { Role } from '../auth/enums/role.enum';
import { SeoTag } from '../seo_tag/entities/seo_tag.entity';
import {
    canPublishCmsContent,
    ensureCmsDeletePermission,
    resolvePublishStatus,
} from '../auth/utils/cms-access.util';

import { assertUrlAvailable, normalizeSlug } from '../url-check/url-check.util';

@Injectable()
export class CmsPagesService {
    constructor(
        @InjectRepository(CmsPage)
        private readonly cmsPageRepository: Repository<CmsPage>,
    ) {}

    // 🌟 Added 'user' parameter to check roles
    async create(createCmsPageDto: CreateCmsPageDto, user?: any) {
        const safeDto = {
            ...createCmsPageDto,
            status: resolvePublishStatus(createCmsPageDto.status || CmsStatus.Draft, user),
        };

        const newPage = this.cmsPageRepository.create(safeDto);
        return await this.cmsPageRepository.save(newPage);
    }

    // 🆕 ISOLATED: Turns an uploaded filename into the URL the frontend stores
    // in formData.banner_image. Does not touch create/update/read logic.
    buildBannerImageUrl(filename?: string) {
        if (!filename) {
            throw new BadRequestException('No banner image file was uploaded');
        }
        const baseUrl = `${process.env.BASE_URL}/uploads/cms-content/`;
        return { filename, url: `${baseUrl}${filename}` };
    }

    async findAll() {
        return await this.cmsPageRepository.find({
            where: { status: CmsStatus.Published },
            order: { created_at: 'DESC' }
        });
    }

    async findAllForCms() {
        return await this.cmsPageRepository.find({
            order: { created_at: 'DESC' }
        });
    }

    async findOne(id: number) {
        const page = await this.cmsPageRepository.findOne({ where: { id } });
        if (!page) {
            throw new NotFoundException(`Page with ID ${id} not found`);
        }
        return page;
    }

    // 🌟 Added 'user' parameter to check roles
    async update(id: number, updateData: any, user?: any) {
        const page = await this.findOne(id);
        const safeUpdateData = { ...updateData };

        if (safeUpdateData.status !== undefined) {
            safeUpdateData.status = resolvePublishStatus(safeUpdateData.status, user);
        }

        Object.assign(page, safeUpdateData);
        return await this.cmsPageRepository.save(page);
    }

    // async updateSeoContent(id: number, seo_content: any, user?: any) {
    //     const page = await this.findOne(id);
        
    //     page.seo_content = seo_content;

       async updateSeoContent(id: number, seo_content: any, user?: any) {
        const page = await this.findOne(id);

        // Duplicate URL guard: only when the slug is being changed to something new
        const nextSlug = normalizeSlug(seo_content?.slug, 'page');
        const currentSlug = normalizeSlug((page.seo_content as any)?.slug, 'page');
        if (nextSlug && nextSlug !== currentSlug) {
            await assertUrlAvailable(this.cmsPageRepository.manager, 'page', nextSlug, id);
        }

        page.seo_content = seo_content;
        if (!canPublishCmsContent(user) && page.status === CmsStatus.Published) {
            page.status = CmsStatus.Pending;
        }
        return await this.cmsPageRepository.save(page);
    }


    /** Bulk page actions. Individual slugs and canonical URLs are never overwritten. */
    async bulkAction(body: any, user?: any) {
        const ids = Array.isArray(body?.ids) ? Array.from(new Set(body.ids.map((value: any) => Number(value)))) : [];
        if (
    !ids.length ||
    ids.length > 500 ||
    ids.some(
        (id: unknown) =>
            typeof id !== 'number' ||
            !Number.isSafeInteger(id) ||
            id <= 0
    )
) {
    throw new BadRequestException('Select between 1 and 500 valid pages.');
}
        const action = String(body?.action || '').trim().toLowerCase();
        if (String(user?.role || '').toLowerCase() === Role.SEO.toLowerCase() && action !== 'seo') {
            throw new ForbiddenException('SEO users can only apply bulk SEO updates to pages.');
        }
        const pages = await this.cmsPageRepository.find({ where: { id: In(ids) } });
        if (pages.length !== ids.length) throw new NotFoundException('One or more selected pages no longer exist. Refresh and try again.');

        if (action === 'publish' || action === 'unpublish') {
            if (!canPublishCmsContent(user)) throw new ForbiddenException('You do not have permission to publish or unpublish pages.');
            await this.cmsPageRepository.update({ id: In(ids) }, { status: action === 'publish' ? CmsStatus.Published : CmsStatus.Draft });
            return { message: `${pages.length} page(s) ${action === 'publish' ? 'published' : 'unpublished'}.`, affected: pages.length };
        }
        if (action === 'trash') {
            ensureCmsDeletePermission(user);
            await this.cmsPageRepository.update({ id: In(ids) }, { deleted_by: user?.username ?? null });
            await this.cmsPageRepository.softDelete({ id: In(ids) });
            return { message: `${pages.length} page(s) moved to Trash.`, affected: pages.length };
        }
        if (action === 'seo') {
            const input = body?.seo && typeof body.seo === 'object' ? body.seo : {};
            const fields: Record<string, any> = {};
            for (const key of ['meta_title','meta_description','keywords','meta_robots','og_title','og_description','og_image','sitemap_change_frequency']) {
                if (typeof input[key] === 'string' && input[key].trim() !== '') fields[key] = input[key].trim();
            }
            if (input.include_in_sitemap === true || input.include_in_sitemap === false) fields.include_in_sitemap = input.include_in_sitemap;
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
            const seoRepo = this.cmsPageRepository.manager.getRepository(SeoTag);
            for (const page of pages) {
                const legacy = { ...(page.seo_content || {}) };
                if (fields.meta_title !== undefined) legacy.meta_title = fields.meta_title;
                if (fields.meta_description !== undefined) legacy.meta_description = fields.meta_description;
                if (fields.keywords !== undefined) legacy.meta_keywords = fields.keywords;
                if (fields.og_title !== undefined) legacy.og_title = fields.og_title;
                if (fields.og_description !== undefined) legacy.og_description = fields.og_description;
                if (fields.og_image !== undefined) legacy.og_image = fields.og_image;
                if (fields.include_in_sitemap !== undefined) legacy.include_in_sitemap = fields.include_in_sitemap;
                if (fields.sitemap_change_frequency !== undefined) legacy.sitemap_change_frequency = fields.sitemap_change_frequency;
                if (fields.sitemap_priority !== undefined) legacy.sitemap_priority = fields.sitemap_priority;
                if (fields.meta_robots !== undefined) {
                    const [indexRule='index', followRule='follow'] = fields.meta_robots.split(',').map((v: string) => v.trim().toLowerCase());
                    legacy.meta_robots_index = indexRule; legacy.meta_robots_follow = followRule;
                }
                if (!canPublishCmsContent(user) && page.status === CmsStatus.Published) page.status = CmsStatus.Pending;
                page.seo_content = legacy;
                await this.cmsPageRepository.save(page);
                const slug = String(legacy.slug || '').trim().replace(/^\/+|\/+$/g, '');
                if (!slug) continue;
                const routePath = `/${slug}`;
                const candidates = [routePath, slug, `https://hcinterior.in${routePath}`];
                const tags = await seoRepo.find({ where: candidates.map((page_name) => ({ page_name })) });
                const tagFields: Record<string, any> = {};
                for (const key of ['meta_title','meta_description','keywords','meta_robots','og_title','og_description','og_image','include_in_sitemap','sitemap_change_frequency','sitemap_priority']) if (fields[key] !== undefined) tagFields[key] = fields[key];
                if (!canPublishCmsContent(user)) tagFields.status = 'inactive';
                if (tags.length) { tags.forEach((tag) => Object.assign(tag, tagFields)); await seoRepo.save(tags); }
                else await seoRepo.save(seoRepo.create({ page_name: routePath, ...tagFields, status: canPublishCmsContent(user) ? 'active' : 'inactive' }));
            }
            return { message: `SEO fields updated for ${pages.length} page(s).`, affected: pages.length };
        }
        throw new BadRequestException('Unsupported bulk action for pages.');
    }

    async findBySlug(slug: string) {
        const pages = await this.cmsPageRepository.find({ where: { status: CmsStatus.Published } });
        const page = pages.find(p => p.seo_content && p.seo_content.slug === slug);
        
        if (!page) {
            throw new NotFoundException(`Published page with slug ${slug} not found`);
        }
        return page;
    }

    async duplicate(id: number) {
        const originalPage = await this.findOne(id);
        
        const duplicateData = {
            ...originalPage,
            title: `${originalPage.title} (Copy)`,
            status: CmsStatus.Draft,
            id: undefined, 
            seo_content: null, 
            created_at: undefined,
            updated_at: undefined,
        };

        const newPage = this.cmsPageRepository.create(duplicateData);
        return await this.cmsPageRepository.save(newPage);
    }

    // async remove(id: number) {
    //     const page = await this.findOne(id);
    //     return await this.cmsPageRepository.remove(page);
    // }


    async remove(id: number, user?: any) {
        const page = await this.findOne(id);
        await this.cmsPageRepository.update(id, { deleted_by: user?.username ?? null });
        await this.cmsPageRepository.softDelete(id);
        return page;
    }
}
