// // // // // import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// // // // // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // // // // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // // // // import { InjectRepository } from '@nestjs/typeorm';
// // // // // import { CmsBlog } from './entities/cms_blog.entity';
// // // // // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // // // // import { Repository } from 'typeorm';
// // // // // import { CmsStatus } from '../auth/enums/cms-status.enum';
// // // // // import { canPublishCmsContent, resolvePublishStatus } from '../auth/utils/cms-access.util';
// // // // // import { assertUrlAvailable, normalizeSlug } from '../url-check/url-check.util';

// // // // // @Injectable()
// // // // // export class CmsBlogService {
// // // // //   constructor(
// // // // //     @InjectRepository(CmsBlog)
// // // // //     private readonly cmsBlogRepository: Repository<CmsBlog>,
// // // // //     @InjectRepository(CmsBlogVersion)
// // // // //     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
// // // // //   ) { }

// // // // //   private formatBlog(blog: CmsBlog | null) {
// // // // //   if (!blog) return null;
// // // // //   const baseUrl = process.env.BASE_URL || 'http://localhost:9999';
// // // // //   const imagePath = blog.image && !blog.image.startsWith('http') 
// // // // //       ? `${baseUrl}/uploads/blog/${blog.image}` 
// // // // //       : blog.image;
// // // // //   return { ...blog, image: imagePath };
// // // // // }

// // // // //   // --- REUSABLE BACKUP FUNCTION ---
// // // // //   private async createBackupVersion(blog: CmsBlog) {
// // // // //     const backup = this.cmsBlogVersionRepository.create({
// // // // //       blogId: blog.id,
// // // // //       title: blog.title || 'Untitled',
// // // // //       writer_name: blog.writer_name || '',
// // // // //       description: blog.description || '',
// // // // //       image: blog.image,
// // // // //       image_alt: blog.image_alt,
// // // // //       status: blog.status,
// // // // //       seo_content: blog.seo_content,
// // // // //       published_on: blog.published_on
// // // // //     });
// // // // //     await this.cmsBlogVersionRepository.save(backup);

// // // // //     // Enforce Max 3 Backups
// // // // //     const versions = await this.cmsBlogVersionRepository.find({
// // // // //         where: { blogId: blog.id },
// // // // //         order: { savedAt: 'ASC' } // Oldest first
// // // // //     });
    
// // // // //     if (versions.length > 3) {
// // // // //         const versionsToDelete = versions.slice(0, versions.length - 3);
// // // // //         await this.cmsBlogVersionRepository.remove(versionsToDelete);
// // // // //     }
// // // // //   }

// // // // //   // --- SMART AUTO-SAVE LOGIC ---
// // // // //   async autoSave(autoSaveDto: any, image: string, user?: any) {
// // // // //     const { id, ...data } = autoSaveDto;
// // // // //     let blogId = id ? Number(id) : null;
// // // // //     let blog = null;

// // // // //     if (blogId) {
// // // // //         blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
// // // // //     }

// // // // //     if (!blog) {
// // // // //         // 1. Create a brand new draft so progress is NEVER lost on new blogs
// // // // //         const seo_content = {
// // // // //           slug: "", canonical_url: "", meta_title: "", meta_description: "",
// // // // //           meta_keywords: "", custom_code: "", meta_robots_index: "index",
// // // // //           meta_robots_follow: "follow", include_in_sitemap: true,
// // // // //           sitemap_change_frequency: "weekly", sitemap_priority: "0.64"
// // // // //         };

// // // // //         blog = this.cmsBlogRepository.create({
// // // // //             // ...data,
// // // // //             // title: data.title || 'Untitled Draft',
// // // // //             published_on: data.published_on || null,
// // // // //             image_alt: data.image_alt || null,
// // // // //             title: data.title || 'Untitled Draft',
// // // // //             description: data.description || '',
// // // // //             writer_name: data.writer_name || 'Admin',
// // // // //             status: CmsStatus.Draft, // Hardcode as draft for unsaved new entries
// // // // //             image: image || null,
// // // // //             seo_content,
// // // // //         });
// // // // //         await this.cmsBlogRepository.save(blog);
// // // // //         return this.formatBlog(blog);
// // // // //     } else {
// // // // //         // 2. Update existing blog draft
// // // // //         const lastVersion = await this.cmsBlogVersionRepository.findOne({
// // // // //             where: { blogId: blog.id },
// // // // //             order: { savedAt: 'DESC' }
// // // // //         });
        
// // // // //         // Prevent background auto-saves from eating up all 3 backup slots instantly.
// // // // //         // It will only create a new historic version if 5 minutes have passed.
// // // // //         const FIVE_MINUTES = 5 * 60 * 1000;
// // // // //         const now = new Date().getTime();
// // // // //         const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;
        
// // // // //         if (now - lastSavedAt > FIVE_MINUTES) {
// // // // //             await this.createBackupVersion(blog);
// // // // //         }

// // // // //         // const updateData: any = { ...data };
// // // // //                 const updateData: any = {
// // // // //             title: data.title,
// // // // //             description: data.description,
// // // // //             writer_name: data.writer_name,
// // // // //             published_on: data.published_on,
// // // // //             image_alt: data.image_alt,
// // // // //         };
// // // // //         Object.keys(updateData).forEach((k) => updateData[k] === undefined && delete updateData[k]);
// // // // //         if (image) updateData.image = image;

// // // // //         await this.cmsBlogRepository.update(blog.id, updateData);
// // // // //         const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
// // // // //         return this.formatBlog(updatedBlog);
// // // // //     }
// // // // //   }

// // // // //   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
// // // // //     if (image && !createCmsBlogDto?.image_alt?.trim()) {
// // // // //       throw new BadRequestException('Featured image alt text is required');
// // // // //     }

// // // // //     const seo_content = {
// // // // //       slug: "", canonical_url: "", meta_title: "", meta_description: "",
// // // // //       meta_keywords: "", custom_code: "", meta_robots_index: "index",
// // // // //       meta_robots_follow: "follow", include_in_sitemap: true,
// // // // //       sitemap_change_frequency: "weekly", sitemap_priority: "0.64"
// // // // //     };

// // // // //     const newBlog = this.cmsBlogRepository.create({
// // // // //       ...createCmsBlogDto,
// // // // //       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
// // // // //       image,
// // // // //       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
// // // // //       seo_content,
// // // // //     });

// // // // //     await this.cmsBlogRepository.save(newBlog);
// // // // //     return this.formatBlog(newBlog);
// // // // //   }

// // // // //   async findAll() {
// // // // //     const blogs = await this.cmsBlogRepository.find({
// // // // //       where: { status: CmsStatus.Published }, order: { id: 'DESC' },
// // // // //     });
// // // // //     return blogs.map((blog) => this.formatBlog(blog));
// // // // //   }

// // // // //   async findAllForCms() {
// // // // //     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
// // // // //     return blogs.map((blog) => this.formatBlog(blog));
// // // // //   }

// // // // //   async findAllRouteList() {
// // // // //     const blogs = await this.cmsBlogRepository.find({
// // // // //       where: { status: CmsStatus.Published }, order: { id: 'DESC' },
// // // // //       select: ['id', 'title', 'seo_content', 'status'],
// // // // //     });

// // // // //     return blogs.filter(blog => blog.seo_content && blog.seo_content.slug).map(blog => ({
// // // // //       source: `/${blog.seo_content.slug}`, destination: `/blog-detail?id=${blog.id}`,
// // // // //     }));
// // // // //   }

// // // // //   async findOne(id: number) {
// // // // //     const blog = await this.cmsBlogRepository.findOne({
// // // // //       where: { id, status: CmsStatus.Published },
// // // // //     });
// // // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // // //     return this.formatBlog(blog);
// // // // //   }

// // // // //   async findOneBySlug(slug: string) {
// // // // //   const blog = await this.cmsBlogRepository.createQueryBuilder('blog')
// // // // //     .where("blog.seo_content ->> '$.slug' = :slug", { slug })
// // // // //     .andWhere('blog.status = :status', { status: CmsStatus.Published })
// // // // //     .getOne();

// // // // //   if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
// // // // //   return this.formatBlog(blog);
// // // // // }

// // // // //   async update(id: number, updateCmsBlogDto: UpdateCmsBlogDto, image: string, user?: any) {
// // // // //     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
// // // // //     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // // //     // Manual Updates ALWAYS trigger a strict backup history
// // // // //     await this.createBackupVersion(existingBlog);

// // // // //     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

// // // // //     if ((image || existingBlog.image) && !resolvedImageAlt) {
// // // // //       throw new BadRequestException('Featured image alt text is required');
// // // // //     }

// // // // //     const updateData: Partial<UpdateCmsBlogDto & { image: string }> = {
// // // // //       ...updateCmsBlogDto,
// // // // //       image_alt: resolvedImageAlt,
// // // // //       status: resolvePublishStatus(updateCmsBlogDto?.status ?? existingBlog.status, user),
// // // // //     };

// // // // //     if (image) updateData.image = image;

// // // // //     await this.cmsBlogRepository.update(id, updateData);
// // // // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
// // // // //     return this.formatBlog(updatedBlog);
// // // // //   }

// // // // //   // async updateSeoContent(id: number, seo_content: any, user?: any) {
// // // // //   //   const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // // //   //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // // //   async updateSeoContent(id: number, seo_content: any, user?: any) {
// // // // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // // //     // Duplicate URL guard: only when the slug is being changed to something new
// // // // //     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
// // // // //     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
// // // // //     if (nextSlug && nextSlug !== currentSlug) {
// // // // //       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
// // // // //     }
    
// // // // //     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
// // // // //         ? CmsStatus.Pending : blog.status;
        
// // // // //     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
// // // // //     return { message: `SEO content for blog with id ${id} has been updated`, status: nextStatus };
// // // // //   }

// // // // //   // async remove(id: number) {
// // // // //   //   const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // // //   //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // // //   //   await this.cmsBlogRepository.delete(id);
// // // // //   //   return { message: `Blog with id ${id} has been removed` };
// // // // //   // }

// // // // //   async remove(id: number, user?: any) {
// // // // //       const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // // //       if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // // //       await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
// // // // //       await this.cmsBlogRepository.softDelete(id);
// // // // //       return { message: `Blog with id ${id} has been moved to Trash` };
// // // // //     }

// // // // //   async getVersions(blogId: number) {
// // // // //     return await this.cmsBlogVersionRepository.find({
// // // // //       where: { blogId },
// // // // //       order: { savedAt: 'DESC' }, 
// // // // //     });
// // // // //   }

// // // // //   async restoreVersion(blogId: number, versionId: number, user?: any) {
// // // // //     const version = await this.cmsBlogVersionRepository.findOne({
// // // // //       where: { id: versionId, blogId },
// // // // //     });

// // // // //     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

// // // // //     const restoreData = {
// // // // //         title: version.title,
// // // // //         description: version.description,
// // // // //         writer_name: version.writer_name,
// // // // //         image_alt: version.image_alt,
// // // // //         status: version.status,
// // // // //         published_on: version.published_on
// // // // //     };

// // // // //     return await this.update(blogId, restoreData, version.image, user);
// // // // //   }
// // // // // }




// // // // import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// // // // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // // // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // // // import { InjectRepository } from '@nestjs/typeorm';
// // // // import { In, Repository } from 'typeorm';
// // // // import { CmsBlog } from './entities/cms_blog.entity';
// // // // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // // // import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
// // // // import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';
// // // // import { CmsStatus } from '../auth/enums/cms-status.enum';
// // // // import {
// // // //   canPublishCmsContent,
// // // //   resolvePublishStatus,
// // // // } from '../auth/utils/cms-access.util';
// // // // import {
// // // //   assertUrlAvailable,
// // // //   normalizeSlug,
// // // // } from '../url-check/url-check.util';

// // // // @Injectable()
// // // // export class CmsBlogService {
// // // //   constructor(
// // // //     @InjectRepository(CmsBlog)
// // // //     private readonly cmsBlogRepository: Repository<CmsBlog>,
// // // //     @InjectRepository(CmsBlogVersion)
// // // //     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
// // // //     @InjectRepository(BlogCategory)
// // // //     private readonly categoryRepository: Repository<BlogCategory>,
// // // //     @InjectRepository(BlogAuthor)
// // // //     private readonly authorRepository: Repository<BlogAuthor>,
// // // //   ) {}

// // // //   /**
// // // //    * Convert an uploaded filename into the same public URL format used by the
// // // //    * existing blog image API. Full URLs and root-relative paths are preserved.
// // // //    */
// // // //   private formatUploadImage(filePath: string | null | undefined): string | null {
// // // //     if (!filePath) return null;

// // // //     const path = String(filePath).trim();
// // // //     if (!path) return null;
// // // //     if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('/')) {
// // // //       return path;
// // // //     }

// // // //     const baseUrl = (process.env.BASE_URL || 'http://localhost:9999').replace(/\/+$/, '');
// // // //     const relativePath = path.startsWith('uploads/')
// // // //       ? path
// // // //       : `uploads/blog/${path}`;

// // // //     return `${baseUrl}/${relativePath}`;
// // // //   }

// // // //   private formatBlog(blog: CmsBlog | null) {
// // // //     if (!blog) return null;

// // // //     return {
// // // //       ...blog,
// // // //       image: this.formatUploadImage(blog.image),
// // // //     };
// // // //   }

// // // //   /**
// // // //    * Normalize the optional IDs received from JSON or multipart FormData.
// // // //    * An omitted value is kept as undefined (do not change it on an update),
// // // //    * while null/blank means that the assignment should be cleared.
// // // //    */
// // // //   private parseOptionalId(value: unknown, fieldLabel: string): number | null | undefined {
// // // //     if (value === undefined) return undefined;
// // // //     if (value === null || (typeof value === 'string' && value.trim() === '')) {
// // // //       return null;
// // // //     }

// // // //     const id = Number(value);
// // // //     if (!Number.isSafeInteger(id) || id <= 0) {
// // // //       throw new BadRequestException(`${fieldLabel} must be a valid ID`);
// // // //     }

// // // //     return id;
// // // //   }

// // // //   /**
// // // //    * Tags are stored as a JSON array of names on cms_blog. Accept arrays from
// // // //    * JSON requests and JSON/comma-separated strings from multipart FormData.
// // // //    */
// // // //   private parseTags(value: unknown): string[] {
// // // //     if (value === undefined || value === null || value === '') return [];

// // // //     let values: unknown[];

// // // //     if (Array.isArray(value)) {
// // // //       values = value;
// // // //     } else if (typeof value === 'string') {
// // // //       const trimmed = value.trim();
// // // //       if (!trimmed) return [];

// // // //       try {
// // // //         const parsed: unknown = JSON.parse(trimmed);
// // // //         values = Array.isArray(parsed) ? parsed : [trimmed];
// // // //       } catch {
// // // //         values = trimmed.split(',');
// // // //       }
// // // //     } else {
// // // //       values = [value];
// // // //     }

// // // //     const uniqueTags = new Map<string, string>();
// // // //     for (const item of values) {
// // // //       const tagName = String(item ?? '').trim();
// // // //       if (!tagName) continue;

// // // //       const key = tagName.toLocaleLowerCase();
// // // //       if (!uniqueTags.has(key)) uniqueTags.set(key, tagName);
// // // //     }

// // // //     return Array.from(uniqueTags.values());
// // // //   }

// // // //   private async validateTaxonomyAssignments(
// // // //     categoryId: number | null | undefined,
// // // //     authorId: number | null | undefined,
// // // //   ): Promise<void> {
// // // //     const [category, author] = await Promise.all([
// // // //       categoryId ? this.categoryRepository.findOneBy({ id: categoryId }) : Promise.resolve(null),
// // // //       authorId ? this.authorRepository.findOneBy({ id: authorId }) : Promise.resolve(null),
// // // //     ]);

// // // //     if (categoryId && !category) {
// // // //       throw new BadRequestException('The selected blog category does not exist');
// // // //     }
// // // //     if (authorId && !author) {
// // // //       throw new BadRequestException('The selected blog author does not exist');
// // // //     }
// // // //   }

// // // //   private toEnrichedBlog(
// // // //     blog: CmsBlog,
// // // //     category: BlogCategory | null,
// // // //     author: BlogAuthor | null,
// // // //   ) {
// // // //     const formattedAuthor = author
// // // //       ? {
// // // //           ...author,
// // // //           photo: this.formatUploadImage(author.photo),
// // // //         }
// // // //       : null;

// // // //     return {
// // // //       ...this.formatBlog(blog),
// // // //       category,
// // // //       category_name: category?.name || null,
// // // //       category_slug: category?.slug || null,
// // // //       author: formattedAuthor,
// // // //       tags: Array.isArray(blog.tags) ? blog.tags : [],
// // // //     };
// // // //   }

// // // //   private async enrichBlog(blog: CmsBlog | null) {
// // // //     if (!blog) return null;

// // // //     const [category, author] = await Promise.all([
// // // //       blog.category_id
// // // //         ? this.categoryRepository.findOneBy({ id: blog.category_id })
// // // //         : Promise.resolve(null),
// // // //       blog.author_id
// // // //         ? this.authorRepository.findOneBy({ id: blog.author_id })
// // // //         : Promise.resolve(null),
// // // //     ]);

// // // //     return this.toEnrichedBlog(blog, category, author);
// // // //   }

// // // //   /** Batch-load taxonomy records to avoid one category/author query per row. */
// // // //   private async enrichBlogs(blogs: CmsBlog[]) {
// // // //     if (!blogs.length) return [];

// // // //     const categoryIds = Array.from(
// // // //       new Set(blogs.map((blog) => blog.category_id).filter((id): id is number => !!id)),
// // // //     );
// // // //     const authorIds = Array.from(
// // // //       new Set(blogs.map((blog) => blog.author_id).filter((id): id is number => !!id)),
// // // //     );

// // // //     const [categories, authors] = await Promise.all([
// // // //       categoryIds.length
// // // //         ? this.categoryRepository.find({ where: { id: In(categoryIds) } })
// // // //         : Promise.resolve([]),
// // // //       authorIds.length
// // // //         ? this.authorRepository.find({ where: { id: In(authorIds) } })
// // // //         : Promise.resolve([]),
// // // //     ]);

// // // //     const categoriesById = new Map(categories.map((category) => [category.id, category]));
// // // //     const authorsById = new Map(authors.map((author) => [author.id, author]));

// // // //     return blogs.map((blog) =>
// // // //       this.toEnrichedBlog(
// // // //         blog,
// // // //         blog.category_id ? categoriesById.get(blog.category_id) || null : null,
// // // //         blog.author_id ? authorsById.get(blog.author_id) || null : null,
// // // //       ),
// // // //     );
// // // //   }

// // // //   // --- REUSABLE BACKUP FUNCTION ---
// // // //   private async createBackupVersion(blog: CmsBlog) {
// // // //     const backup = this.cmsBlogVersionRepository.create({
// // // //       blogId: blog.id,
// // // //       title: blog.title || 'Untitled',
// // // //       writer_name: blog.writer_name || '',
// // // //       description: blog.description || '',
// // // //       image: blog.image,
// // // //       image_alt: blog.image_alt,
// // // //       category_id: blog.category_id ?? null,
// // // //       author_id: blog.author_id ?? null,
// // // //       tags: Array.isArray(blog.tags) ? [...blog.tags] : [],
// // // //       status: blog.status,
// // // //       seo_content: blog.seo_content,
// // // //       published_on: blog.published_on,
// // // //     });

// // // //     await this.cmsBlogVersionRepository.save(backup);

// // // //     // Enforce the existing maximum of three backups per blog.
// // // //     const versions = await this.cmsBlogVersionRepository.find({
// // // //       where: { blogId: blog.id },
// // // //       order: { savedAt: 'ASC' },
// // // //     });

// // // //     if (versions.length > 3) {
// // // //       const versionsToDelete = versions.slice(0, versions.length - 3);
// // // //       await this.cmsBlogVersionRepository.remove(versionsToDelete);
// // // //     }
// // // //   }

// // // //   // --- SMART AUTO-SAVE LOGIC ---
// // // //   async autoSave(autoSaveDto: any, image: string, user?: any) {
// // // //     const { id, ...data } = autoSaveDto || {};
// // // //     const blogId = id ? Number(id) : null;
// // // //     let blog: CmsBlog | null = null;

// // // //     if (blogId && Number.isSafeInteger(blogId) && blogId > 0) {
// // // //       blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
// // // //     }

// // // //     if (!blog) {
// // // //       // Keep the existing behavior: autosave creates a draft for a new blog.
// // // //       const categoryId = this.parseOptionalId(data.category_id, 'Category');
// // // //       const authorId = this.parseOptionalId(data.author_id, 'Author');
// // // //       await this.validateTaxonomyAssignments(categoryId, authorId);

// // // //       const seo_content = {
// // // //         slug: '',
// // // //         canonical_url: '',
// // // //         meta_title: '',
// // // //         meta_description: '',
// // // //         meta_keywords: '',
// // // //         custom_code: '',
// // // //         meta_robots_index: 'index',
// // // //         meta_robots_follow: 'follow',
// // // //         include_in_sitemap: true,
// // // //         sitemap_change_frequency: 'weekly',
// // // //         sitemap_priority: '0.64',
// // // //       };

// // // //       const newDraft = this.cmsBlogRepository.create({
// // // //         published_on: data.published_on || null,
// // // //         image_alt: data.image_alt || null,
// // // //         title: data.title || 'Untitled Draft',
// // // //         description: data.description || '',
// // // //         writer_name: data.writer_name || 'Admin',
// // // //         status: CmsStatus.Draft,
// // // //         image: image || null,
// // // //         category_id: categoryId ?? null,
// // // //         author_id: authorId ?? null,
// // // //         tags: this.parseTags(data.tags),
// // // //         seo_content,
// // // //       });

// // // //       const savedDraft = await this.cmsBlogRepository.save(newDraft);
// // // //       return this.enrichBlog(savedDraft);
// // // //     }

// // // //     const categoryId = data.category_id !== undefined
// // // //       ? this.parseOptionalId(data.category_id, 'Category')
// // // //       : undefined;
// // // //     const authorId = data.author_id !== undefined
// // // //       ? this.parseOptionalId(data.author_id, 'Author')
// // // //       : undefined;
// // // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // // //     // Preserve the existing five-minute autosave backup throttling.
// // // //     const lastVersion = await this.cmsBlogVersionRepository.findOne({
// // // //       where: { blogId: blog.id },
// // // //       order: { savedAt: 'DESC' },
// // // //     });

// // // //     const FIVE_MINUTES = 5 * 60 * 1000;
// // // //     const now = Date.now();
// // // //     const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;

// // // //     if (now - lastSavedAt > FIVE_MINUTES) {
// // // //       await this.createBackupVersion(blog);
// // // //     }

// // // //     const updateData: Record<string, any> = {
// // // //       title: data.title,
// // // //       description: data.description,
// // // //       writer_name: data.writer_name,
// // // //       published_on: data.published_on,
// // // //       image_alt: data.image_alt,
// // // //     };

// // // //     if (data.category_id !== undefined) updateData.category_id = categoryId;
// // // //     if (data.author_id !== undefined) updateData.author_id = authorId;
// // // //     if (data.tags !== undefined) updateData.tags = this.parseTags(data.tags);

// // // //     Object.keys(updateData).forEach((key) => {
// // // //       if (updateData[key] === undefined) delete updateData[key];
// // // //     });

// // // //     if (image) updateData.image = image;

// // // //     await this.cmsBlogRepository.update(blog.id, updateData);
// // // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
// // // //     return this.enrichBlog(updatedBlog);
// // // //   }

// // // //   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
// // // //     if (image && !createCmsBlogDto?.image_alt?.trim()) {
// // // //       throw new BadRequestException('Featured image alt text is required');
// // // //     }

// // // //     const categoryId = this.parseOptionalId(createCmsBlogDto.category_id, 'Category');
// // // //     const authorId = this.parseOptionalId(createCmsBlogDto.author_id, 'Author');
// // // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // // //     const seo_content = {
// // // //       slug: '',
// // // //       canonical_url: '',
// // // //       meta_title: '',
// // // //       meta_description: '',
// // // //       meta_keywords: '',
// // // //       custom_code: '',
// // // //       meta_robots_index: 'index',
// // // //       meta_robots_follow: 'follow',
// // // //       include_in_sitemap: true,
// // // //       sitemap_change_frequency: 'weekly',
// // // //       sitemap_priority: '0.64',
// // // //     };

// // // //     const newBlog = this.cmsBlogRepository.create({
// // // //       ...createCmsBlogDto,
// // // //       category_id: categoryId ?? null,
// // // //       author_id: authorId ?? null,
// // // //       tags: this.parseTags(createCmsBlogDto.tags),
// // // //       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
// // // //       image: image || null,
// // // //       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
// // // //       seo_content,
// // // //     });

// // // //     const savedBlog = await this.cmsBlogRepository.save(newBlog);
// // // //     return this.enrichBlog(savedBlog);
// // // //   }

// // // //   async findAll() {
// // // //     const blogs = await this.cmsBlogRepository.find({
// // // //       where: { status: CmsStatus.Published },
// // // //       order: { id: 'DESC' },
// // // //     });
// // // //     return this.enrichBlogs(blogs);
// // // //   }

// // // //   async findAllForCms() {
// // // //     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
// // // //     return this.enrichBlogs(blogs);
// // // //   }

// // // //   async findAllRouteList() {
// // // //     const blogs = await this.cmsBlogRepository.find({
// // // //       where: { status: CmsStatus.Published },
// // // //       order: { id: 'DESC' },
// // // //       select: ['id', 'title', 'seo_content', 'status'],
// // // //     });

// // // //     return blogs
// // // //       .filter((blog) => blog.seo_content && blog.seo_content.slug)
// // // //       .map((blog) => ({
// // // //         source: `/${blog.seo_content.slug}`,
// // // //         destination: `/blog-detail?id=${blog.id}`,
// // // //       }));
// // // //   }

// // // //   async findOne(id: number) {
// // // //     const blog = await this.cmsBlogRepository.findOne({
// // // //       where: { id, status: CmsStatus.Published },
// // // //     });
// // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // //     return this.enrichBlog(blog);
// // // //   }

// // // //   async findOneBySlug(slug: string) {
// // // //     const blog = await this.cmsBlogRepository
// // // //       .createQueryBuilder('blog')
// // // //       .where("blog.seo_content ->> '$.slug' = :slug", { slug })
// // // //       .andWhere('blog.status = :status', { status: CmsStatus.Published })
// // // //       .getOne();

// // // //     if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
// // // //     return this.enrichBlog(blog);
// // // //   }

// // // //   async update(
// // // //     id: number,
// // // //     updateCmsBlogDto: UpdateCmsBlogDto,
// // // //     image: string,
// // // //     user?: any,
// // // //   ) {
// // // //     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // //     const categoryId = updateCmsBlogDto.category_id !== undefined
// // // //       ? this.parseOptionalId(updateCmsBlogDto.category_id, 'Category')
// // // //       : undefined;
// // // //     const authorId = updateCmsBlogDto.author_id !== undefined
// // // //       ? this.parseOptionalId(updateCmsBlogDto.author_id, 'Author')
// // // //       : undefined;

// // // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // // //     // Manual Updates ALWAYS trigger a strict backup history.
// // // //     await this.createBackupVersion(existingBlog);

// // // //     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

// // // //     if ((image || existingBlog.image) && !resolvedImageAlt) {
// // // //       throw new BadRequestException('Featured image alt text is required');
// // // //     }

// // // //     const updateData: Record<string, any> = { ...updateCmsBlogDto };
// // // //     // Remove these raw multipart values; add back normalized values below.
// // // //     delete updateData.category_id;
// // // //     delete updateData.author_id;
// // // //     delete updateData.tags;
// // // //     updateData.image_alt = resolvedImageAlt;
// // // //     updateData.status = resolvePublishStatus(
// // // //       updateCmsBlogDto?.status ?? existingBlog.status,
// // // //       user,
// // // //     );

// // // //     if (updateCmsBlogDto.category_id !== undefined) updateData.category_id = categoryId;
// // // //     if (updateCmsBlogDto.author_id !== undefined) updateData.author_id = authorId;
// // // //     if (updateCmsBlogDto.tags !== undefined) updateData.tags = this.parseTags(updateCmsBlogDto.tags);
// // // //     if (image) updateData.image = image;

// // // //     await this.cmsBlogRepository.update(id, updateData);
// // // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     return this.enrichBlog(updatedBlog);
// // // //   }

// // // //   async updateSeoContent(id: number, seo_content: any, user?: any) {
// // // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // //     // Keep the existing duplicate-URL guard for blog SEO slugs.
// // // //     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
// // // //     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
// // // //     if (nextSlug && nextSlug !== currentSlug) {
// // // //       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
// // // //     }

// // // //     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
// // // //       ? CmsStatus.Pending
// // // //       : blog.status;

// // // //     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
// // // //     return {
// // // //       message: `SEO content for blog with id ${id} has been updated`,
// // // //       status: nextStatus,
// // // //     };
// // // //   }

// // // //   async remove(id: number, user?: any) {
// // // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // //     await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
// // // //     await this.cmsBlogRepository.softDelete(id);
// // // //     return { message: `Blog with id ${id} has been moved to Trash` };
// // // //   }

// // // //   /** Paginated published posts for a category landing page. */
// // // //   async findCategoryPosts(
// // // //     slug: string,
// // // //     page: number | string = 1,
// // // //     limit: number | string = 9,
// // // //   ) {
// // // //     const category = await this.categoryRepository.findOneBy({ slug });
// // // //     if (!category) throw new NotFoundException('Blog category not found');

// // // //     const requestedPage = Math.floor(Number(page));
// // // //     const requestedLimit = Math.floor(Number(limit));
// // // //     const safePage = Number.isFinite(requestedPage) && requestedPage > 0
// // // //       ? requestedPage
// // // //       : 1;
// // // //     const safeLimit = Number.isFinite(requestedLimit) && requestedLimit > 0
// // // //       ? Math.min(requestedLimit, 30)
// // // //       : 9;

// // // //     const [blogs, total] = await this.cmsBlogRepository.findAndCount({
// // // //       where: {
// // // //         category_id: category.id,
// // // //         status: CmsStatus.Published,
// // // //       },
// // // //       order: { published_on: 'DESC', id: 'DESC' },
// // // //       skip: (safePage - 1) * safeLimit,
// // // //       take: safeLimit,
// // // //     });

// // // //     return {
// // // //       category,
// // // //       posts: await this.enrichBlogs(blogs),
// // // //       page: safePage,
// // // //       limit: safeLimit,
// // // //       total,
// // // //       totalPages: Math.ceil(total / safeLimit),
// // // //     };
// // // //   }

// // // //   async getVersions(blogId: number) {
// // // //     return this.cmsBlogVersionRepository.find({
// // // //       where: { blogId },
// // // //       order: { savedAt: 'DESC' },
// // // //     });
// // // //   }

// // // //   async restoreVersion(blogId: number, versionId: number, user?: any) {
// // // //     const version = await this.cmsBlogVersionRepository.findOne({
// // // //       where: { id: versionId, blogId },
// // // //     });

// // // //     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

// // // //     const restoreData: UpdateCmsBlogDto = {
// // // //       title: version.title,
// // // //       description: version.description,
// // // //       writer_name: version.writer_name,
// // // //       image_alt: version.image_alt,
// // // //       category_id: version.category_id ?? null,
// // // //       author_id: version.author_id ?? null,
// // // //       tags: Array.isArray(version.tags) ? version.tags : [],
// // // //       status: version.status,
// // // //       published_on: version.published_on,
// // // //     };

// // // //     return this.update(blogId, restoreData, version.image, user);
// // // //   }
// // // // }




// // // // import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// // // // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // // // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // // // import { InjectRepository } from '@nestjs/typeorm';
// // // // import { CmsBlog } from './entities/cms_blog.entity';
// // // // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // // // import { Repository } from 'typeorm';
// // // // import { CmsStatus } from '../auth/enums/cms-status.enum';
// // // // import { canPublishCmsContent, resolvePublishStatus } from '../auth/utils/cms-access.util';
// // // // import { assertUrlAvailable, normalizeSlug } from '../url-check/url-check.util';

// // // // @Injectable()
// // // // export class CmsBlogService {
// // // //   constructor(
// // // //     @InjectRepository(CmsBlog)
// // // //     private readonly cmsBlogRepository: Repository<CmsBlog>,
// // // //     @InjectRepository(CmsBlogVersion)
// // // //     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
// // // //   ) { }

// // // //   private formatBlog(blog: CmsBlog | null) {
// // // //   if (!blog) return null;
// // // //   const baseUrl = process.env.BASE_URL || 'http://localhost:9999';
// // // //   const imagePath = blog.image && !blog.image.startsWith('http') 
// // // //       ? `${baseUrl}/uploads/blog/${blog.image}` 
// // // //       : blog.image;
// // // //   return { ...blog, image: imagePath };
// // // // }

// // // //   // --- REUSABLE BACKUP FUNCTION ---
// // // //   private async createBackupVersion(blog: CmsBlog) {
// // // //     const backup = this.cmsBlogVersionRepository.create({
// // // //       blogId: blog.id,
// // // //       title: blog.title || 'Untitled',
// // // //       writer_name: blog.writer_name || '',
// // // //       description: blog.description || '',
// // // //       image: blog.image,
// // // //       image_alt: blog.image_alt,
// // // //       status: blog.status,
// // // //       seo_content: blog.seo_content,
// // // //       published_on: blog.published_on
// // // //     });
// // // //     await this.cmsBlogVersionRepository.save(backup);

// // // //     // Enforce Max 3 Backups
// // // //     const versions = await this.cmsBlogVersionRepository.find({
// // // //         where: { blogId: blog.id },
// // // //         order: { savedAt: 'ASC' } // Oldest first
// // // //     });
    
// // // //     if (versions.length > 3) {
// // // //         const versionsToDelete = versions.slice(0, versions.length - 3);
// // // //         await this.cmsBlogVersionRepository.remove(versionsToDelete);
// // // //     }
// // // //   }

// // // //   // --- SMART AUTO-SAVE LOGIC ---
// // // //   async autoSave(autoSaveDto: any, image: string, user?: any) {
// // // //     const { id, ...data } = autoSaveDto;
// // // //     let blogId = id ? Number(id) : null;
// // // //     let blog = null;

// // // //     if (blogId) {
// // // //         blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
// // // //     }

// // // //     if (!blog) {
// // // //         // 1. Create a brand new draft so progress is NEVER lost on new blogs
// // // //         const seo_content = {
// // // //           slug: "", canonical_url: "", meta_title: "", meta_description: "",
// // // //           meta_keywords: "", custom_code: "", meta_robots_index: "index",
// // // //           meta_robots_follow: "follow", include_in_sitemap: true,
// // // //           sitemap_change_frequency: "weekly", sitemap_priority: "0.64"
// // // //         };

// // // //         blog = this.cmsBlogRepository.create({
// // // //             // ...data,
// // // //             // title: data.title || 'Untitled Draft',
// // // //             published_on: data.published_on || null,
// // // //             image_alt: data.image_alt || null,
// // // //             title: data.title || 'Untitled Draft',
// // // //             description: data.description || '',
// // // //             writer_name: data.writer_name || 'Admin',
// // // //             status: CmsStatus.Draft, // Hardcode as draft for unsaved new entries
// // // //             image: image || null,
// // // //             seo_content,
// // // //         });
// // // //         await this.cmsBlogRepository.save(blog);
// // // //         return this.formatBlog(blog);
// // // //     } else {
// // // //         // 2. Update existing blog draft
// // // //         const lastVersion = await this.cmsBlogVersionRepository.findOne({
// // // //             where: { blogId: blog.id },
// // // //             order: { savedAt: 'DESC' }
// // // //         });
        
// // // //         // Prevent background auto-saves from eating up all 3 backup slots instantly.
// // // //         // It will only create a new historic version if 5 minutes have passed.
// // // //         const FIVE_MINUTES = 5 * 60 * 1000;
// // // //         const now = new Date().getTime();
// // // //         const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;
        
// // // //         if (now - lastSavedAt > FIVE_MINUTES) {
// // // //             await this.createBackupVersion(blog);
// // // //         }

// // // //         // const updateData: any = { ...data };
// // // //                 const updateData: any = {
// // // //             title: data.title,
// // // //             description: data.description,
// // // //             writer_name: data.writer_name,
// // // //             published_on: data.published_on,
// // // //             image_alt: data.image_alt,
// // // //         };
// // // //         Object.keys(updateData).forEach((k) => updateData[k] === undefined && delete updateData[k]);
// // // //         if (image) updateData.image = image;

// // // //         await this.cmsBlogRepository.update(blog.id, updateData);
// // // //         const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
// // // //         return this.formatBlog(updatedBlog);
// // // //     }
// // // //   }

// // // //   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
// // // //     if (image && !createCmsBlogDto?.image_alt?.trim()) {
// // // //       throw new BadRequestException('Featured image alt text is required');
// // // //     }

// // // //     const seo_content = {
// // // //       slug: "", canonical_url: "", meta_title: "", meta_description: "",
// // // //       meta_keywords: "", custom_code: "", meta_robots_index: "index",
// // // //       meta_robots_follow: "follow", include_in_sitemap: true,
// // // //       sitemap_change_frequency: "weekly", sitemap_priority: "0.64"
// // // //     };

// // // //     const newBlog = this.cmsBlogRepository.create({
// // // //       ...createCmsBlogDto,
// // // //       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
// // // //       image,
// // // //       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
// // // //       seo_content,
// // // //     });

// // // //     await this.cmsBlogRepository.save(newBlog);
// // // //     return this.formatBlog(newBlog);
// // // //   }

// // // //   async findAll() {
// // // //     const blogs = await this.cmsBlogRepository.find({
// // // //       where: { status: CmsStatus.Published }, order: { id: 'DESC' },
// // // //     });
// // // //     return blogs.map((blog) => this.formatBlog(blog));
// // // //   }

// // // //   async findAllForCms() {
// // // //     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
// // // //     return blogs.map((blog) => this.formatBlog(blog));
// // // //   }

// // // //   async findAllRouteList() {
// // // //     const blogs = await this.cmsBlogRepository.find({
// // // //       where: { status: CmsStatus.Published }, order: { id: 'DESC' },
// // // //       select: ['id', 'title', 'seo_content', 'status'],
// // // //     });

// // // //     return blogs.filter(blog => blog.seo_content && blog.seo_content.slug).map(blog => ({
// // // //       source: `/${blog.seo_content.slug}`, destination: `/blog-detail?id=${blog.id}`,
// // // //     }));
// // // //   }

// // // //   async findOne(id: number) {
// // // //     const blog = await this.cmsBlogRepository.findOne({
// // // //       where: { id, status: CmsStatus.Published },
// // // //     });
// // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // //     return this.formatBlog(blog);
// // // //   }

// // // //   async findOneBySlug(slug: string) {
// // // //   const blog = await this.cmsBlogRepository.createQueryBuilder('blog')
// // // //     .where("blog.seo_content ->> '$.slug' = :slug", { slug })
// // // //     .andWhere('blog.status = :status', { status: CmsStatus.Published })
// // // //     .getOne();

// // // //   if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
// // // //   return this.formatBlog(blog);
// // // // }

// // // //   async update(id: number, updateCmsBlogDto: UpdateCmsBlogDto, image: string, user?: any) {
// // // //     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // //     // Manual Updates ALWAYS trigger a strict backup history
// // // //     await this.createBackupVersion(existingBlog);

// // // //     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

// // // //     if ((image || existingBlog.image) && !resolvedImageAlt) {
// // // //       throw new BadRequestException('Featured image alt text is required');
// // // //     }

// // // //     const updateData: Partial<UpdateCmsBlogDto & { image: string }> = {
// // // //       ...updateCmsBlogDto,
// // // //       image_alt: resolvedImageAlt,
// // // //       status: resolvePublishStatus(updateCmsBlogDto?.status ?? existingBlog.status, user),
// // // //     };

// // // //     if (image) updateData.image = image;

// // // //     await this.cmsBlogRepository.update(id, updateData);
// // // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     return this.formatBlog(updatedBlog);
// // // //   }

// // // //   // async updateSeoContent(id: number, seo_content: any, user?: any) {
// // // //   //   const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //   //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // //   async updateSeoContent(id: number, seo_content: any, user?: any) {
// // // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // //     // Duplicate URL guard: only when the slug is being changed to something new
// // // //     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
// // // //     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
// // // //     if (nextSlug && nextSlug !== currentSlug) {
// // // //       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
// // // //     }
    
// // // //     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
// // // //         ? CmsStatus.Pending : blog.status;
        
// // // //     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
// // // //     return { message: `SEO content for blog with id ${id} has been updated`, status: nextStatus };
// // // //   }

// // // //   // async remove(id: number) {
// // // //   //   const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //   //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // //   //   await this.cmsBlogRepository.delete(id);
// // // //   //   return { message: `Blog with id ${id} has been removed` };
// // // //   // }

// // // //   async remove(id: number, user?: any) {
// // // //       const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //       if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // //       await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
// // // //       await this.cmsBlogRepository.softDelete(id);
// // // //       return { message: `Blog with id ${id} has been moved to Trash` };
// // // //     }

// // // //   async getVersions(blogId: number) {
// // // //     return await this.cmsBlogVersionRepository.find({
// // // //       where: { blogId },
// // // //       order: { savedAt: 'DESC' }, 
// // // //     });
// // // //   }

// // // //   async restoreVersion(blogId: number, versionId: number, user?: any) {
// // // //     const version = await this.cmsBlogVersionRepository.findOne({
// // // //       where: { id: versionId, blogId },
// // // //     });

// // // //     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

// // // //     const restoreData = {
// // // //         title: version.title,
// // // //         description: version.description,
// // // //         writer_name: version.writer_name,
// // // //         image_alt: version.image_alt,
// // // //         status: version.status,
// // // //         published_on: version.published_on
// // // //     };

// // // //     return await this.update(blogId, restoreData, version.image, user);
// // // //   }
// // // // }




// // // import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// // // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // // import { InjectRepository } from '@nestjs/typeorm';
// // // import { In, Repository } from 'typeorm';
// // // import { CmsBlog } from './entities/cms_blog.entity';
// // // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // // import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
// // // import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';
// // // import { BlogListingPage } from './entities/blog-listing-page.entity';
// // // import { CmsStatus } from '../auth/enums/cms-status.enum';
// // // import {
// // //   canPublishCmsContent,
// // //   resolvePublishStatus,
// // // } from '../auth/utils/cms-access.util';
// // // import {
// // //   assertUrlAvailable,
// // //   normalizeSlug,
// // // } from '../url-check/url-check.util';

// // // @Injectable()
// // // export class CmsBlogService {
// // //   constructor(
// // //     @InjectRepository(CmsBlog)
// // //     private readonly cmsBlogRepository: Repository<CmsBlog>,
// // //     @InjectRepository(CmsBlogVersion)
// // //     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
// // //     @InjectRepository(BlogCategory)
// // //     private readonly categoryRepository: Repository<BlogCategory>,
// // //     @InjectRepository(BlogAuthor)
// // //     private readonly authorRepository: Repository<BlogAuthor>,
// // //     @InjectRepository(BlogListingPage)
// // //     private readonly listingPageRepository: Repository<BlogListingPage>,
// // //   ) {}

// // //   /**
// // //    * Convert an uploaded filename into the same public URL format used by the
// // //    * existing blog image API. Full URLs and root-relative paths are preserved.
// // //    */
// // //   private formatUploadImage(filePath: string | null | undefined): string | null {
// // //     if (!filePath) return null;

// // //     const path = String(filePath).trim();
// // //     if (!path) return null;
// // //     if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('/')) {
// // //       return path;
// // //     }

// // //     const baseUrl = (process.env.BASE_URL || 'http://localhost:9999').replace(/\/+$/, '');
// // //     const relativePath = path.startsWith('uploads/')
// // //       ? path
// // //       : `uploads/blog/${path}`;

// // //     return `${baseUrl}/${relativePath}`;
// // //   }

// // //   private formatBlog(blog: CmsBlog | null) {
// // //     if (!blog) return null;

// // //     return {
// // //       ...blog,
// // //       image: this.formatUploadImage(blog.image),
// // //     };
// // //   }

// // //   /**
// // //    * Normalize the optional IDs received from JSON or multipart FormData.
// // //    * An omitted value is kept as undefined (do not change it on an update),
// // //    * while null/blank means that the assignment should be cleared.
// // //    */
// // //   private parseOptionalId(value: unknown, fieldLabel: string): number | null | undefined {
// // //     if (value === undefined) return undefined;
// // //     if (value === null || (typeof value === 'string' && value.trim() === '')) {
// // //       return null;
// // //     }

// // //     const id = Number(value);
// // //     if (!Number.isSafeInteger(id) || id <= 0) {
// // //       throw new BadRequestException(`${fieldLabel} must be a valid ID`);
// // //     }

// // //     return id;
// // //   }

// // //   /**
// // //    * Tags are stored as a JSON array of names on cms_blog. Accept arrays from
// // //    * JSON requests and JSON/comma-separated strings from multipart FormData.
// // //    */
// // //   private parseTags(value: unknown): string[] {
// // //     if (value === undefined || value === null || value === '') return [];

// // //     let values: unknown[];

// // //     if (Array.isArray(value)) {
// // //       values = value;
// // //     } else if (typeof value === 'string') {
// // //       const trimmed = value.trim();
// // //       if (!trimmed) return [];

// // //       try {
// // //         const parsed: unknown = JSON.parse(trimmed);
// // //         values = Array.isArray(parsed) ? parsed : [trimmed];
// // //       } catch {
// // //         values = trimmed.split(',');
// // //       }
// // //     } else {
// // //       values = [value];
// // //     }

// // //     const uniqueTags = new Map<string, string>();
// // //     for (const item of values) {
// // //       const tagName = String(item ?? '').trim();
// // //       if (!tagName) continue;

// // //       const key = tagName.toLocaleLowerCase();
// // //       if (!uniqueTags.has(key)) uniqueTags.set(key, tagName);
// // //     }

// // //     return Array.from(uniqueTags.values());
// // //   }

// // //   private async validateTaxonomyAssignments(
// // //     categoryId: number | null | undefined,
// // //     authorId: number | null | undefined,
// // //   ): Promise<void> {
// // //     const [category, author] = await Promise.all([
// // //       categoryId ? this.categoryRepository.findOneBy({ id: categoryId }) : Promise.resolve(null),
// // //       authorId ? this.authorRepository.findOneBy({ id: authorId }) : Promise.resolve(null),
// // //     ]);

// // //     if (categoryId && !category) {
// // //       throw new BadRequestException('The selected blog category does not exist');
// // //     }
// // //     if (authorId && !author) {
// // //       throw new BadRequestException('The selected blog author does not exist');
// // //     }
// // //   }

// // //   private toEnrichedBlog(
// // //     blog: CmsBlog,
// // //     category: BlogCategory | null,
// // //     author: BlogAuthor | null,
// // //   ) {
// // //     const formattedAuthor = author
// // //       ? {
// // //           ...author,
// // //           photo: this.formatUploadImage(author.photo),
// // //         }
// // //       : null;

// // //     return {
// // //       ...this.formatBlog(blog),
// // //       category,
// // //       category_name: category?.name || null,
// // //       category_slug: category?.slug || null,
// // //       author: formattedAuthor,
// // //       tags: Array.isArray(blog.tags) ? blog.tags : [],
// // //     };
// // //   }

// // //   private async enrichBlog(blog: CmsBlog | null) {
// // //     if (!blog) return null;

// // //     const [category, author] = await Promise.all([
// // //       blog.category_id
// // //         ? this.categoryRepository.findOneBy({ id: blog.category_id })
// // //         : Promise.resolve(null),
// // //       blog.author_id
// // //         ? this.authorRepository.findOneBy({ id: blog.author_id })
// // //         : Promise.resolve(null),
// // //     ]);

// // //     return this.toEnrichedBlog(blog, category, author);
// // //   }

// // //   /** Batch-load taxonomy records to avoid one category/author query per row. */
// // //   private async enrichBlogs(blogs: CmsBlog[]) {
// // //     if (!blogs.length) return [];

// // //     const categoryIds = Array.from(
// // //       new Set(blogs.map((blog) => blog.category_id).filter((id): id is number => !!id)),
// // //     );
// // //     const authorIds = Array.from(
// // //       new Set(blogs.map((blog) => blog.author_id).filter((id): id is number => !!id)),
// // //     );

// // //     const [categories, authors] = await Promise.all([
// // //       categoryIds.length
// // //         ? this.categoryRepository.find({ where: { id: In(categoryIds) } })
// // //         : Promise.resolve([]),
// // //       authorIds.length
// // //         ? this.authorRepository.find({ where: { id: In(authorIds) } })
// // //         : Promise.resolve([]),
// // //     ]);

// // //     const categoriesById = new Map(categories.map((category) => [category.id, category]));
// // //     const authorsById = new Map(authors.map((author) => [author.id, author]));

// // //     return blogs.map((blog) =>
// // //       this.toEnrichedBlog(
// // //         blog,
// // //         blog.category_id ? categoriesById.get(blog.category_id) || null : null,
// // //         blog.author_id ? authorsById.get(blog.author_id) || null : null,
// // //       ),
// // //     );
// // //   }

// // //   // --- REUSABLE BACKUP FUNCTION ---
// // //   private async createBackupVersion(blog: CmsBlog) {
// // //     const backup = this.cmsBlogVersionRepository.create({
// // //       blogId: blog.id,
// // //       title: blog.title || 'Untitled',
// // //       writer_name: blog.writer_name || '',
// // //       description: blog.description || '',
// // //       image: blog.image,
// // //       image_alt: blog.image_alt,
// // //       category_id: blog.category_id ?? null,
// // //       author_id: blog.author_id ?? null,
// // //       tags: Array.isArray(blog.tags) ? [...blog.tags] : [],
// // //       status: blog.status,
// // //       seo_content: blog.seo_content,
// // //       published_on: blog.published_on,
// // //     });

// // //     await this.cmsBlogVersionRepository.save(backup);

// // //     // Enforce the existing maximum of three backups per blog.
// // //     const versions = await this.cmsBlogVersionRepository.find({
// // //       where: { blogId: blog.id },
// // //       order: { savedAt: 'ASC' },
// // //     });

// // //     if (versions.length > 3) {
// // //       const versionsToDelete = versions.slice(0, versions.length - 3);
// // //       await this.cmsBlogVersionRepository.remove(versionsToDelete);
// // //     }
// // //   }

// // //   // --- SMART AUTO-SAVE LOGIC ---
// // //   async autoSave(autoSaveDto: any, image: string, user?: any) {
// // //     const { id, ...data } = autoSaveDto || {};
// // //     const blogId = id ? Number(id) : null;
// // //     let blog: CmsBlog | null = null;

// // //     if (blogId && Number.isSafeInteger(blogId) && blogId > 0) {
// // //       blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
// // //     }

// // //     if (!blog) {
// // //       // Keep the existing behavior: autosave creates a draft for a new blog.
// // //       const categoryId = this.parseOptionalId(data.category_id, 'Category');
// // //       const authorId = this.parseOptionalId(data.author_id, 'Author');
// // //       await this.validateTaxonomyAssignments(categoryId, authorId);

// // //       const seo_content = {
// // //         slug: '',
// // //         canonical_url: '',
// // //         meta_title: '',
// // //         meta_description: '',
// // //         meta_keywords: '',
// // //         custom_code: '',
// // //         meta_robots_index: 'index',
// // //         meta_robots_follow: 'follow',
// // //         include_in_sitemap: true,
// // //         sitemap_change_frequency: 'weekly',
// // //         sitemap_priority: '0.64',
// // //       };

// // //       const newDraft = this.cmsBlogRepository.create({
// // //         published_on: data.published_on || null,
// // //         image_alt: data.image_alt || null,
// // //         title: data.title || 'Untitled Draft',
// // //         description: data.description || '',
// // //         writer_name: data.writer_name || 'Admin',
// // //         status: CmsStatus.Draft,
// // //         image: image || null,
// // //         category_id: categoryId ?? null,
// // //         author_id: authorId ?? null,
// // //         tags: this.parseTags(data.tags),
// // //         seo_content,
// // //       });

// // //       const savedDraft = await this.cmsBlogRepository.save(newDraft);
// // //       return this.enrichBlog(savedDraft);
// // //     }

// // //     const categoryId = data.category_id !== undefined
// // //       ? this.parseOptionalId(data.category_id, 'Category')
// // //       : undefined;
// // //     const authorId = data.author_id !== undefined
// // //       ? this.parseOptionalId(data.author_id, 'Author')
// // //       : undefined;
// // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // //     // Preserve the existing five-minute autosave backup throttling.
// // //     const lastVersion = await this.cmsBlogVersionRepository.findOne({
// // //       where: { blogId: blog.id },
// // //       order: { savedAt: 'DESC' },
// // //     });

// // //     const FIVE_MINUTES = 5 * 60 * 1000;
// // //     const now = Date.now();
// // //     const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;

// // //     if (now - lastSavedAt > FIVE_MINUTES) {
// // //       await this.createBackupVersion(blog);
// // //     }

// // //     const updateData: Record<string, any> = {
// // //       title: data.title,
// // //       description: data.description,
// // //       writer_name: data.writer_name,
// // //       published_on: data.published_on,
// // //       image_alt: data.image_alt,
// // //     };

// // //     if (data.category_id !== undefined) updateData.category_id = categoryId;
// // //     if (data.author_id !== undefined) updateData.author_id = authorId;
// // //     if (data.tags !== undefined) updateData.tags = this.parseTags(data.tags);

// // //     Object.keys(updateData).forEach((key) => {
// // //       if (updateData[key] === undefined) delete updateData[key];
// // //     });

// // //     if (image) updateData.image = image;

// // //     await this.cmsBlogRepository.update(blog.id, updateData);
// // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
// // //     return this.enrichBlog(updatedBlog);
// // //   }

// // //   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
// // //     if (image && !createCmsBlogDto?.image_alt?.trim()) {
// // //       throw new BadRequestException('Featured image alt text is required');
// // //     }

// // //     const categoryId = this.parseOptionalId(createCmsBlogDto.category_id, 'Category');
// // //     const authorId = this.parseOptionalId(createCmsBlogDto.author_id, 'Author');
// // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // //     const seo_content = {
// // //       slug: '',
// // //       canonical_url: '',
// // //       meta_title: '',
// // //       meta_description: '',
// // //       meta_keywords: '',
// // //       custom_code: '',
// // //       meta_robots_index: 'index',
// // //       meta_robots_follow: 'follow',
// // //       include_in_sitemap: true,
// // //       sitemap_change_frequency: 'weekly',
// // //       sitemap_priority: '0.64',
// // //     };

// // //     const newBlog = this.cmsBlogRepository.create({
// // //       ...createCmsBlogDto,
// // //       category_id: categoryId ?? null,
// // //       author_id: authorId ?? null,
// // //       tags: this.parseTags(createCmsBlogDto.tags),
// // //       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
// // //       image: image || null,
// // //       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
// // //       seo_content,
// // //     });

// // //     const savedBlog = await this.cmsBlogRepository.save(newBlog);
// // //     return this.enrichBlog(savedBlog);
// // //   }

// // //   async findAll() {
// // //     const blogs = await this.cmsBlogRepository.find({
// // //       where: { status: CmsStatus.Published },
// // //       order: { id: 'DESC' },
// // //     });
// // //     return this.enrichBlogs(blogs);
// // //   }

// // //   async findAllForCms() {
// // //     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
// // //     return this.enrichBlogs(blogs);
// // //   }

// // //   async findAllRouteList() {
// // //     const blogs = await this.cmsBlogRepository.find({
// // //       where: { status: CmsStatus.Published },
// // //       order: { id: 'DESC' },
// // //       select: ['id', 'title', 'seo_content', 'status'],
// // //     });

// // //     return blogs
// // //       .filter((blog) => blog.seo_content && blog.seo_content.slug)
// // //       .map((blog) => ({
// // //         source: `/${blog.seo_content.slug}`,
// // //         destination: `/blog-detail?id=${blog.id}`,
// // //       }));
// // //   }

// // //   async findOne(id: number) {
// // //     const blog = await this.cmsBlogRepository.findOne({
// // //       where: { id, status: CmsStatus.Published },
// // //     });
// // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // //     return this.enrichBlog(blog);
// // //   }

// // //   async findOneBySlug(slug: string) {
// // //     const blog = await this.cmsBlogRepository
// // //       .createQueryBuilder('blog')
// // //       .where("blog.seo_content ->> '$.slug' = :slug", { slug })
// // //       .andWhere('blog.status = :status', { status: CmsStatus.Published })
// // //       .getOne();

// // //     if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
// // //     return this.enrichBlog(blog);
// // //   }

// // //   async update(
// // //     id: number,
// // //     updateCmsBlogDto: UpdateCmsBlogDto,
// // //     image: string,
// // //     user?: any,
// // //   ) {
// // //     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
// // //     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //     const categoryId = updateCmsBlogDto.category_id !== undefined
// // //       ? this.parseOptionalId(updateCmsBlogDto.category_id, 'Category')
// // //       : undefined;
// // //     const authorId = updateCmsBlogDto.author_id !== undefined
// // //       ? this.parseOptionalId(updateCmsBlogDto.author_id, 'Author')
// // //       : undefined;

// // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // //     // Manual Updates ALWAYS trigger a strict backup history.
// // //     await this.createBackupVersion(existingBlog);

// // //     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

// // //     if ((image || existingBlog.image) && !resolvedImageAlt) {
// // //       throw new BadRequestException('Featured image alt text is required');
// // //     }

// // //     const updateData: Record<string, any> = { ...updateCmsBlogDto };
// // //     // Remove these raw multipart values; add back normalized values below.
// // //     delete updateData.category_id;
// // //     delete updateData.author_id;
// // //     delete updateData.tags;
// // //     updateData.image_alt = resolvedImageAlt;
// // //     updateData.status = resolvePublishStatus(
// // //       updateCmsBlogDto?.status ?? existingBlog.status,
// // //       user,
// // //     );

// // //     if (updateCmsBlogDto.category_id !== undefined) updateData.category_id = categoryId;
// // //     if (updateCmsBlogDto.author_id !== undefined) updateData.author_id = authorId;
// // //     if (updateCmsBlogDto.tags !== undefined) updateData.tags = this.parseTags(updateCmsBlogDto.tags);
// // //     if (image) updateData.image = image;

// // //     await this.cmsBlogRepository.update(id, updateData);
// // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
// // //     return this.enrichBlog(updatedBlog);
// // //   }

// // //   async updateSeoContent(id: number, seo_content: any, user?: any) {
// // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //     // Keep the existing duplicate-URL guard for blog SEO slugs.
// // //     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
// // //     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
// // //     if (nextSlug && nextSlug !== currentSlug) {
// // //       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
// // //     }

// // //     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
// // //       ? CmsStatus.Pending
// // //       : blog.status;

// // //     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
// // //     return {
// // //       message: `SEO content for blog with id ${id} has been updated`,
// // //       status: nextStatus,
// // //     };
// // //   }

// // //   async remove(id: number, user?: any) {
// // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //     await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
// // //     await this.cmsBlogRepository.softDelete(id);
// // //     return { message: `Blog with id ${id} has been moved to Trash` };
// // //   }

// // //   // ---------------------------------------------------------------------
// // //   // /blog listing pages (CMS-controlled pagination)
// // //   // ---------------------------------------------------------------------

// // //   /** Admin: every configured listing page, lowest page number first. */
// // //   async getListingConfig() {
// // //     const pages = await this.listingPageRepository.find({ order: { page_number: 'ASC' } });
// // //     return pages.map((p) => ({
// // //       page_number: p.page_number,
// // //       show_all: !!p.show_all,
// // //       post_ids: Array.isArray(p.post_ids) ? p.post_ids : [],
// // //     }));
// // //   }

// // //   /** Admin: replace the whole listing configuration in one go. */
// // //   async saveListingConfig(input: any) {
// // //     const rows = Array.isArray(input?.pages) ? input.pages : null;
// // //     if (!rows) throw new BadRequestException('pages must be an array');
// // //     if (rows.length > 100) throw new BadRequestException('A maximum of 100 pages is allowed');

// // //     const seen = new Set<number>();
// // //     const clean: Array<{ page_number: number; show_all: boolean; post_ids: number[] }> = [];
// // //     for (const row of rows) {
// // //       const pageNumber = Number(row?.page_number);
// // //       if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 9999) {
// // //         throw new BadRequestException('Page number must be a whole number between 1 and 9999');
// // //       }
// // //       if (seen.has(pageNumber)) {
// // //         throw new BadRequestException(`Page ${pageNumber} is added more than once`);
// // //       }
// // //       seen.add(pageNumber);

// // //       const showAll = row?.show_all === true || row?.show_all === 'true' || row?.show_all === 1;
// // //       const ids = Array.from(
// // //         new Set(
// // //           (Array.isArray(row?.post_ids) ? row.post_ids : [])
// // //             .map((id: any) => Number(id))
// // //             .filter((id: number) => Number.isInteger(id) && id > 0),
// // //         ),
// // //       ) as number[];
// // //       if (!showAll && ids.length === 0) {
// // //         throw new BadRequestException(`Page ${pageNumber}: select at least one blog or choose "Show all blogs"`);
// // //       }
// // //       clean.push({ page_number: pageNumber, show_all: showAll, post_ids: showAll ? [] : ids });
// // //     }

// // //     // A blog can be assigned to only one page.
// // //     const owner = new Map<number, number>();
// // //     for (const row of clean) {
// // //       for (const id of row.post_ids) {
// // //         if (owner.has(id) && owner.get(id) !== row.page_number) {
// // //           throw new BadRequestException(`Blog #${id} is selected on both page ${owner.get(id)} and page ${row.page_number}`);
// // //         }
// // //         owner.set(id, row.page_number);
// // //       }
// // //     }

// // //     await this.listingPageRepository.manager.transaction(async (manager) => {
// // //       const repo = manager.getRepository(BlogListingPage);
// // //       await repo.createQueryBuilder().delete().execute();
// // //       if (clean.length) await repo.insert(clean);
// // //     });
// // //     return this.getListingConfig();
// // //   }

// // //   /**
// // //    * Public: posts for /blog?page=N.
// // //    * Only page numbers added in the CMS exist. Anything else (99, 100, "abc",
// // //    * "1.5", "-1", "01") throws 404 so pagination can never run unbounded.
// // //    * When no page has been configured yet, page 1 lists every published blog
// // //    * so the site keeps working until the admin sets pages up.
// // //    */
// // //   async findListingPage(rawPage: unknown) {
// // //     const text = String(rawPage ?? '1').trim();
// // //     if (!/^[1-9]\d{0,3}$/.test(text)) throw new NotFoundException('Blog page not found');
// // //     const pageNumber = Number(text);

// // //     let config = await this.listingPageRepository.find({ order: { page_number: 'ASC' } });
// // //     if (!config.length) {
// // //       config = [Object.assign(new BlogListingPage(), { page_number: 1, show_all: true, post_ids: [] })];
// // //     }
// // //     const current = config.find((p) => p.page_number === pageNumber);
// // //     if (!current) throw new NotFoundException('Blog page not found');

// // //     const published = await this.cmsBlogRepository.find({
// // //       where: { status: CmsStatus.Published },
// // //       order: { published_on: 'DESC', id: 'DESC' },
// // //     });

// // //     let pageBlogs: CmsBlog[];
// // //     if (current.show_all) {
// // //       pageBlogs = published;
// // //     } else {
// // //       const byId = new Map(published.map((b) => [b.id, b]));
// // //       pageBlogs = (current.post_ids || [])
// // //         .map((id) => byId.get(Number(id)))
// // //         .filter((b): b is CmsBlog => !!b);
// // //     }

// // //     // Tabs show every category that has a published post, not only this page's.
// // //     const usedCategoryIds = Array.from(
// // //       new Set(published.map((b) => b.category_id).filter((id): id is number => !!id)),
// // //     );
// // //     const categories = usedCategoryIds.length
// // //       ? await this.categoryRepository.find({
// // //           where: { id: In(usedCategoryIds) },
// // //           order: { sort_order: 'ASC', name: 'ASC' },
// // //         })
// // //       : [];

// // //     return {
// // //       page: pageNumber,
// // //       pages: config.map((p) => p.page_number),
// // //       posts: await this.enrichBlogs(pageBlogs),
// // //       categories,
// // //     };
// // //   }

// // //   /** Paginated published posts for a category landing page. */
// // //   async findCategoryPosts(
// // //     slug: string,
// // //     page: number | string = 1,
// // //     limit: number | string = 9,
// // //   ) {
// // //     const category = await this.categoryRepository.findOneBy({ slug });
// // //     if (!category) throw new NotFoundException('Blog category not found');

// // //     const requestedPage = Math.floor(Number(page));
// // //     const requestedLimit = Math.floor(Number(limit));
// // //     const safePage = Number.isFinite(requestedPage) && requestedPage > 0
// // //       ? requestedPage
// // //       : 1;
// // //     const safeLimit = Number.isFinite(requestedLimit) && requestedLimit > 0
// // //       ? Math.min(requestedLimit, 30)
// // //       : 9;

// // //     const [blogs, total] = await this.cmsBlogRepository.findAndCount({
// // //       where: {
// // //         category_id: category.id,
// // //         status: CmsStatus.Published,
// // //       },
// // //       order: { published_on: 'DESC', id: 'DESC' },
// // //       skip: (safePage - 1) * safeLimit,
// // //       take: safeLimit,
// // //     });

// // //     return {
// // //       category,
// // //       posts: await this.enrichBlogs(blogs),
// // //       page: safePage,
// // //       limit: safeLimit,
// // //       total,
// // //       totalPages: Math.ceil(total / safeLimit),
// // //     };
// // //   }

// // //   async getVersions(blogId: number) {
// // //     return this.cmsBlogVersionRepository.find({
// // //       where: { blogId },
// // //       order: { savedAt: 'DESC' },
// // //     });
// // //   }

// // //   async restoreVersion(blogId: number, versionId: number, user?: any) {
// // //     const version = await this.cmsBlogVersionRepository.findOne({
// // //       where: { id: versionId, blogId },
// // //     });

// // //     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

// // //     const restoreData: UpdateCmsBlogDto = {
// // //       title: version.title,
// // //       description: version.description,
// // //       writer_name: version.writer_name,
// // //       image_alt: version.image_alt,
// // //       category_id: version.category_id ?? null,
// // //       author_id: version.author_id ?? null,
// // //       tags: Array.isArray(version.tags) ? version.tags : [],
// // //       status: version.status,
// // //       published_on: version.published_on,
// // //     };

// // //     return this.update(blogId, restoreData, version.image, user);
// // //   }
// // // }




// // // // import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
// // // // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // // // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // // // import { InjectRepository } from '@nestjs/typeorm';
// // // // import { CmsBlog } from './entities/cms_blog.entity';
// // // // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // // // import { Repository } from 'typeorm';
// // // // import { CmsStatus } from '../auth/enums/cms-status.enum';
// // // // import { canPublishCmsContent, resolvePublishStatus } from '../auth/utils/cms-access.util';
// // // // import { assertUrlAvailable, normalizeSlug } from '../url-check/url-check.util';

// // // // @Injectable()
// // // // export class CmsBlogService {
// // // //   constructor(
// // // //     @InjectRepository(CmsBlog)
// // // //     private readonly cmsBlogRepository: Repository<CmsBlog>,
// // // //     @InjectRepository(CmsBlogVersion)
// // // //     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
// // // //   ) { }

// // // //   private formatBlog(blog: CmsBlog | null) {
// // // //   if (!blog) return null;
// // // //   const baseUrl = process.env.BASE_URL || 'http://localhost:9999';
// // // //   const imagePath = blog.image && !blog.image.startsWith('http') 
// // // //       ? `${baseUrl}/uploads/blog/${blog.image}` 
// // // //       : blog.image;
// // // //   return { ...blog, image: imagePath };
// // // // }

// // // //   // --- REUSABLE BACKUP FUNCTION ---
// // // //   private async createBackupVersion(blog: CmsBlog) {
// // // //     const backup = this.cmsBlogVersionRepository.create({
// // // //       blogId: blog.id,
// // // //       title: blog.title || 'Untitled',
// // // //       writer_name: blog.writer_name || '',
// // // //       description: blog.description || '',
// // // //       image: blog.image,
// // // //       image_alt: blog.image_alt,
// // // //       status: blog.status,
// // // //       seo_content: blog.seo_content,
// // // //       published_on: blog.published_on
// // // //     });
// // // //     await this.cmsBlogVersionRepository.save(backup);

// // // //     // Enforce Max 3 Backups
// // // //     const versions = await this.cmsBlogVersionRepository.find({
// // // //         where: { blogId: blog.id },
// // // //         order: { savedAt: 'ASC' } // Oldest first
// // // //     });
    
// // // //     if (versions.length > 3) {
// // // //         const versionsToDelete = versions.slice(0, versions.length - 3);
// // // //         await this.cmsBlogVersionRepository.remove(versionsToDelete);
// // // //     }
// // // //   }

// // // //   // --- SMART AUTO-SAVE LOGIC ---
// // // //   async autoSave(autoSaveDto: any, image: string, user?: any) {
// // // //     const { id, ...data } = autoSaveDto;
// // // //     let blogId = id ? Number(id) : null;
// // // //     let blog = null;

// // // //     if (blogId) {
// // // //         blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
// // // //     }

// // // //     if (!blog) {
// // // //         // 1. Create a brand new draft so progress is NEVER lost on new blogs
// // // //         const seo_content = {
// // // //           slug: "", canonical_url: "", meta_title: "", meta_description: "",
// // // //           meta_keywords: "", custom_code: "", meta_robots_index: "index",
// // // //           meta_robots_follow: "follow", include_in_sitemap: true,
// // // //           sitemap_change_frequency: "weekly", sitemap_priority: "0.64"
// // // //         };

// // // //         blog = this.cmsBlogRepository.create({
// // // //             // ...data,
// // // //             // title: data.title || 'Untitled Draft',
// // // //             published_on: data.published_on || null,
// // // //             image_alt: data.image_alt || null,
// // // //             title: data.title || 'Untitled Draft',
// // // //             description: data.description || '',
// // // //             writer_name: data.writer_name || 'Admin',
// // // //             status: CmsStatus.Draft, // Hardcode as draft for unsaved new entries
// // // //             image: image || null,
// // // //             seo_content,
// // // //         });
// // // //         await this.cmsBlogRepository.save(blog);
// // // //         return this.formatBlog(blog);
// // // //     } else {
// // // //         // 2. Update existing blog draft
// // // //         const lastVersion = await this.cmsBlogVersionRepository.findOne({
// // // //             where: { blogId: blog.id },
// // // //             order: { savedAt: 'DESC' }
// // // //         });
        
// // // //         // Prevent background auto-saves from eating up all 3 backup slots instantly.
// // // //         // It will only create a new historic version if 5 minutes have passed.
// // // //         const FIVE_MINUTES = 5 * 60 * 1000;
// // // //         const now = new Date().getTime();
// // // //         const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;
        
// // // //         if (now - lastSavedAt > FIVE_MINUTES) {
// // // //             await this.createBackupVersion(blog);
// // // //         }

// // // //         // const updateData: any = { ...data };
// // // //                 const updateData: any = {
// // // //             title: data.title,
// // // //             description: data.description,
// // // //             writer_name: data.writer_name,
// // // //             published_on: data.published_on,
// // // //             image_alt: data.image_alt,
// // // //         };
// // // //         Object.keys(updateData).forEach((k) => updateData[k] === undefined && delete updateData[k]);
// // // //         if (image) updateData.image = image;

// // // //         await this.cmsBlogRepository.update(blog.id, updateData);
// // // //         const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
// // // //         return this.formatBlog(updatedBlog);
// // // //     }
// // // //   }

// // // //   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
// // // //     if (image && !createCmsBlogDto?.image_alt?.trim()) {
// // // //       throw new BadRequestException('Featured image alt text is required');
// // // //     }

// // // //     const seo_content = {
// // // //       slug: "", canonical_url: "", meta_title: "", meta_description: "",
// // // //       meta_keywords: "", custom_code: "", meta_robots_index: "index",
// // // //       meta_robots_follow: "follow", include_in_sitemap: true,
// // // //       sitemap_change_frequency: "weekly", sitemap_priority: "0.64"
// // // //     };

// // // //     const newBlog = this.cmsBlogRepository.create({
// // // //       ...createCmsBlogDto,
// // // //       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
// // // //       image,
// // // //       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
// // // //       seo_content,
// // // //     });

// // // //     await this.cmsBlogRepository.save(newBlog);
// // // //     return this.formatBlog(newBlog);
// // // //   }

// // // //   async findAll() {
// // // //     const blogs = await this.cmsBlogRepository.find({
// // // //       where: { status: CmsStatus.Published }, order: { id: 'DESC' },
// // // //     });
// // // //     return blogs.map((blog) => this.formatBlog(blog));
// // // //   }

// // // //   async findAllForCms() {
// // // //     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
// // // //     return blogs.map((blog) => this.formatBlog(blog));
// // // //   }

// // // //   async findAllRouteList() {
// // // //     const blogs = await this.cmsBlogRepository.find({
// // // //       where: { status: CmsStatus.Published }, order: { id: 'DESC' },
// // // //       select: ['id', 'title', 'seo_content', 'status'],
// // // //     });

// // // //     return blogs.filter(blog => blog.seo_content && blog.seo_content.slug).map(blog => ({
// // // //       source: `/${blog.seo_content.slug}`, destination: `/blog-detail?id=${blog.id}`,
// // // //     }));
// // // //   }

// // // //   async findOne(id: number) {
// // // //     const blog = await this.cmsBlogRepository.findOne({
// // // //       where: { id, status: CmsStatus.Published },
// // // //     });
// // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // //     return this.formatBlog(blog);
// // // //   }

// // // //   async findOneBySlug(slug: string) {
// // // //   const blog = await this.cmsBlogRepository.createQueryBuilder('blog')
// // // //     .where("blog.seo_content ->> '$.slug' = :slug", { slug })
// // // //     .andWhere('blog.status = :status', { status: CmsStatus.Published })
// // // //     .getOne();

// // // //   if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
// // // //   return this.formatBlog(blog);
// // // // }

// // // //   async update(id: number, updateCmsBlogDto: UpdateCmsBlogDto, image: string, user?: any) {
// // // //     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // //     // Manual Updates ALWAYS trigger a strict backup history
// // // //     await this.createBackupVersion(existingBlog);

// // // //     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

// // // //     if ((image || existingBlog.image) && !resolvedImageAlt) {
// // // //       throw new BadRequestException('Featured image alt text is required');
// // // //     }

// // // //     const updateData: Partial<UpdateCmsBlogDto & { image: string }> = {
// // // //       ...updateCmsBlogDto,
// // // //       image_alt: resolvedImageAlt,
// // // //       status: resolvePublishStatus(updateCmsBlogDto?.status ?? existingBlog.status, user),
// // // //     };

// // // //     if (image) updateData.image = image;

// // // //     await this.cmsBlogRepository.update(id, updateData);
// // // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     return this.formatBlog(updatedBlog);
// // // //   }

// // // //   // async updateSeoContent(id: number, seo_content: any, user?: any) {
// // // //   //   const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //   //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // // 
// // // //   async updateSeoContent(id: number, seo_content: any, user?: any) {
// // // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // // //     // Duplicate URL guard: only when the slug is being changed to something new
// // // //     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
// // // //     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
// // // //     if (nextSlug && nextSlug !== currentSlug) {
// // // //       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
// // // //     }
    
// // // //     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
// // // //         ? CmsStatus.Pending : blog.status;
        
// // // //     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
// // // //     return { message: `SEO content for blog with id ${id} has been updated`, status: nextStatus };
// // // //   }

// // // //   // async remove(id: number) {
// // // //   //   const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //   //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // //   //   await this.cmsBlogRepository.delete(id);
// // // //   //   return { message: `Blog with id ${id} has been removed` };
// // // //   // }

// // // //   async remove(id: number, user?: any) {
// // // //       const blog = await this.cmsBlogRepository.findOneBy({ id });
// // // //       if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // // //       await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
// // // //       await this.cmsBlogRepository.softDelete(id);
// // // //       return { message: `Blog with id ${id} has been moved to Trash` };
// // // //     }

// // // //   async getVersions(blogId: number) {
// // // //     return await this.cmsBlogVersionRepository.find({
// // // //       where: { blogId },
// // // //       order: { savedAt: 'DESC' }, 
// // // //     });
// // // //   }

// // // //   async restoreVersion(blogId: number, versionId: number, user?: any) {
// // // //     const version = await this.cmsBlogVersionRepository.findOne({
// // // //       where: { id: versionId, blogId },
// // // //     });

// // // //     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

// // // //     const restoreData = {
// // // //         title: version.title,
// // // //         description: version.description,
// // // //         writer_name: version.writer_name,
// // // //         image_alt: version.image_alt,
// // // //         status: version.status,
// // // //         published_on: version.published_on
// // // //     };

// // // //     return await this.update(blogId, restoreData, version.image, user);
// // // //   }
// // // // }




// // // import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
// // // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // // import { InjectRepository } from '@nestjs/typeorm';
// // // import { In, Repository } from 'typeorm';
// // // import { CmsBlog } from './entities/cms_blog.entity';
// // // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // // import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
// // // import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';
// // // import { CmsStatus } from '../auth/enums/cms-status.enum';
// // // import {
// // //   canPublishCmsContent,
// // //   resolvePublishStatus,
// // // } from '../auth/utils/cms-access.util';
// // // import {
// // //   assertUrlAvailable,
// // //   normalizeSlug,
// // // } from '../url-check/url-check.util';

// // // @Injectable()
// // // export class CmsBlogService {
// // //   constructor(
// // //     @InjectRepository(CmsBlog)
// // //     private readonly cmsBlogRepository: Repository<CmsBlog>,
// // //     @InjectRepository(CmsBlogVersion)
// // //     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
// // //     @InjectRepository(BlogCategory)
// // //     private readonly categoryRepository: Repository<BlogCategory>,
// // //     @InjectRepository(BlogAuthor)
// // //     private readonly authorRepository: Repository<BlogAuthor>,
// // //   ) {}

// // //   /**
// // //    * Convert an uploaded filename into the same public URL format used by the
// // //    * existing blog image API. Full URLs and root-relative paths are preserved.
// // //    */
// // //   private formatUploadImage(filePath: string | null | undefined): string | null {
// // //     if (!filePath) return null;

// // //     const path = String(filePath).trim();
// // //     if (!path) return null;
// // //     if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('/')) {
// // //       return path;
// // //     }

// // //     const baseUrl = (process.env.BASE_URL || 'http://localhost:9999').replace(/\/+$/, '');
// // //     const relativePath = path.startsWith('uploads/')
// // //       ? path
// // //       : `uploads/blog/${path}`;

// // //     return `${baseUrl}/${relativePath}`;
// // //   }

// // //   private formatBlog(blog: CmsBlog | null) {
// // //     if (!blog) return null;

// // //     return {
// // //       ...blog,
// // //       image: this.formatUploadImage(blog.image),
// // //     };
// // //   }

// // //   /**
// // //    * Normalize the optional IDs received from JSON or multipart FormData.
// // //    * An omitted value is kept as undefined (do not change it on an update),
// // //    * while null/blank means that the assignment should be cleared.
// // //    */
// // //   private parseOptionalId(value: unknown, fieldLabel: string): number | null | undefined {
// // //     if (value === undefined) return undefined;
// // //     if (value === null || (typeof value === 'string' && value.trim() === '')) {
// // //       return null;
// // //     }

// // //     const id = Number(value);
// // //     if (!Number.isSafeInteger(id) || id <= 0) {
// // //       throw new BadRequestException(`${fieldLabel} must be a valid ID`);
// // //     }

// // //     return id;
// // //   }

// // //   /**
// // //    * Tags are stored as a JSON array of names on cms_blog. Accept arrays from
// // //    * JSON requests and JSON/comma-separated strings from multipart FormData.
// // //    */
// // //   private parseTags(value: unknown): string[] {
// // //     if (value === undefined || value === null || value === '') return [];

// // //     let values: unknown[];

// // //     if (Array.isArray(value)) {
// // //       values = value;
// // //     } else if (typeof value === 'string') {
// // //       const trimmed = value.trim();
// // //       if (!trimmed) return [];

// // //       try {
// // //         const parsed: unknown = JSON.parse(trimmed);
// // //         values = Array.isArray(parsed) ? parsed : [trimmed];
// // //       } catch {
// // //         values = trimmed.split(',');
// // //       }
// // //     } else {
// // //       values = [value];
// // //     }

// // //     const uniqueTags = new Map<string, string>();
// // //     for (const item of values) {
// // //       const tagName = String(item ?? '').trim();
// // //       if (!tagName) continue;

// // //       const key = tagName.toLocaleLowerCase();
// // //       if (!uniqueTags.has(key)) uniqueTags.set(key, tagName);
// // //     }

// // //     return Array.from(uniqueTags.values());
// // //   }

// // //   private async validateTaxonomyAssignments(
// // //     categoryId: number | null | undefined,
// // //     authorId: number | null | undefined,
// // //   ): Promise<void> {
// // //     const [category, author] = await Promise.all([
// // //       categoryId ? this.categoryRepository.findOneBy({ id: categoryId }) : Promise.resolve(null),
// // //       authorId ? this.authorRepository.findOneBy({ id: authorId }) : Promise.resolve(null),
// // //     ]);

// // //     if (categoryId && !category) {
// // //       throw new BadRequestException('The selected blog category does not exist');
// // //     }
// // //     if (authorId && !author) {
// // //       throw new BadRequestException('The selected blog author does not exist');
// // //     }
// // //   }

// // //   private toEnrichedBlog(
// // //     blog: CmsBlog,
// // //     category: BlogCategory | null,
// // //     author: BlogAuthor | null,
// // //   ) {
// // //     const formattedAuthor = author
// // //       ? {
// // //           ...author,
// // //           photo: this.formatUploadImage(author.photo),
// // //         }
// // //       : null;

// // //     return {
// // //       ...this.formatBlog(blog),
// // //       category,
// // //       category_name: category?.name || null,
// // //       category_slug: category?.slug || null,
// // //       author: formattedAuthor,
// // //       tags: Array.isArray(blog.tags) ? blog.tags : [],
// // //     };
// // //   }

// // //   private async enrichBlog(blog: CmsBlog | null) {
// // //     if (!blog) return null;

// // //     const [category, author] = await Promise.all([
// // //       blog.category_id
// // //         ? this.categoryRepository.findOneBy({ id: blog.category_id })
// // //         : Promise.resolve(null),
// // //       blog.author_id
// // //         ? this.authorRepository.findOneBy({ id: blog.author_id })
// // //         : Promise.resolve(null),
// // //     ]);

// // //     return this.toEnrichedBlog(blog, category, author);
// // //   }

// // //   /** Batch-load taxonomy records to avoid one category/author query per row. */
// // //   private async enrichBlogs(blogs: CmsBlog[]) {
// // //     if (!blogs.length) return [];

// // //     const categoryIds = Array.from(
// // //       new Set(blogs.map((blog) => blog.category_id).filter((id): id is number => !!id)),
// // //     );
// // //     const authorIds = Array.from(
// // //       new Set(blogs.map((blog) => blog.author_id).filter((id): id is number => !!id)),
// // //     );

// // //     const [categories, authors] = await Promise.all([
// // //       categoryIds.length
// // //         ? this.categoryRepository.find({ where: { id: In(categoryIds) } })
// // //         : Promise.resolve([]),
// // //       authorIds.length
// // //         ? this.authorRepository.find({ where: { id: In(authorIds) } })
// // //         : Promise.resolve([]),
// // //     ]);

// // //     const categoriesById = new Map(categories.map((category) => [category.id, category]));
// // //     const authorsById = new Map(authors.map((author) => [author.id, author]));

// // //     return blogs.map((blog) =>
// // //       this.toEnrichedBlog(
// // //         blog,
// // //         blog.category_id ? categoriesById.get(blog.category_id) || null : null,
// // //         blog.author_id ? authorsById.get(blog.author_id) || null : null,
// // //       ),
// // //     );
// // //   }

// // //   // --- REUSABLE BACKUP FUNCTION ---
// // //   private async createBackupVersion(blog: CmsBlog) {
// // //     const backup = this.cmsBlogVersionRepository.create({
// // //       blogId: blog.id,
// // //       title: blog.title || 'Untitled',
// // //       writer_name: blog.writer_name || '',
// // //       description: blog.description || '',
// // //       image: blog.image,
// // //       image_alt: blog.image_alt,
// // //       category_id: blog.category_id ?? null,
// // //       author_id: blog.author_id ?? null,
// // //       tags: Array.isArray(blog.tags) ? [...blog.tags] : [],
// // //       status: blog.status,
// // //       seo_content: blog.seo_content,
// // //       published_on: blog.published_on,
// // //     });

// // //     await this.cmsBlogVersionRepository.save(backup);

// // //     // Enforce the existing maximum of three backups per blog.
// // //     const versions = await this.cmsBlogVersionRepository.find({
// // //       where: { blogId: blog.id },
// // //       order: { savedAt: 'ASC' },
// // //     });

// // //     if (versions.length > 3) {
// // //       const versionsToDelete = versions.slice(0, versions.length - 3);
// // //       await this.cmsBlogVersionRepository.remove(versionsToDelete);
// // //     }
// // //   }

// // //   // --- SMART AUTO-SAVE LOGIC ---
// // //   async autoSave(autoSaveDto: any, image: string, user?: any) {
// // //     const { id, ...data } = autoSaveDto || {};
// // //     const blogId = id ? Number(id) : null;
// // //     let blog: CmsBlog | null = null;

// // //     if (blogId && Number.isSafeInteger(blogId) && blogId > 0) {
// // //       blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
// // //     }

// // //     if (!blog) {
// // //       // Keep the existing behavior: autosave creates a draft for a new blog.
// // //       const categoryId = this.parseOptionalId(data.category_id, 'Category');
// // //       const authorId = this.parseOptionalId(data.author_id, 'Author');
// // //       await this.validateTaxonomyAssignments(categoryId, authorId);

// // //       const seo_content = {
// // //         slug: '',
// // //         canonical_url: '',
// // //         meta_title: '',
// // //         meta_description: '',
// // //         meta_keywords: '',
// // //         custom_code: '',
// // //         meta_robots_index: 'index',
// // //         meta_robots_follow: 'follow',
// // //         include_in_sitemap: true,
// // //         sitemap_change_frequency: 'weekly',
// // //         sitemap_priority: '0.64',
// // //       };

// // //       const newDraft = this.cmsBlogRepository.create({
// // //         published_on: data.published_on || null,
// // //         image_alt: data.image_alt || null,
// // //         title: data.title || 'Untitled Draft',
// // //         description: data.description || '',
// // //         writer_name: data.writer_name || 'Admin',
// // //         status: CmsStatus.Draft,
// // //         image: image || null,
// // //         category_id: categoryId ?? null,
// // //         author_id: authorId ?? null,
// // //         tags: this.parseTags(data.tags),
// // //         seo_content,
// // //       });

// // //       const savedDraft = await this.cmsBlogRepository.save(newDraft);
// // //       return this.enrichBlog(savedDraft);
// // //     }

// // //     const categoryId = data.category_id !== undefined
// // //       ? this.parseOptionalId(data.category_id, 'Category')
// // //       : undefined;
// // //     const authorId = data.author_id !== undefined
// // //       ? this.parseOptionalId(data.author_id, 'Author')
// // //       : undefined;
// // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // //     // Preserve the existing five-minute autosave backup throttling.
// // //     const lastVersion = await this.cmsBlogVersionRepository.findOne({
// // //       where: { blogId: blog.id },
// // //       order: { savedAt: 'DESC' },
// // //     });

// // //     const FIVE_MINUTES = 5 * 60 * 1000;
// // //     const now = Date.now();
// // //     const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;

// // //     if (now - lastSavedAt > FIVE_MINUTES) {
// // //       await this.createBackupVersion(blog);
// // //     }

// // //     const updateData: Record<string, any> = {
// // //       title: data.title,
// // //       description: data.description,
// // //       writer_name: data.writer_name,
// // //       published_on: data.published_on,
// // //       image_alt: data.image_alt,
// // //     };

// // //     if (data.category_id !== undefined) updateData.category_id = categoryId;
// // //     if (data.author_id !== undefined) updateData.author_id = authorId;
// // //     if (data.tags !== undefined) updateData.tags = this.parseTags(data.tags);

// // //     Object.keys(updateData).forEach((key) => {
// // //       if (updateData[key] === undefined) delete updateData[key];
// // //     });

// // //     if (image) updateData.image = image;

// // //     await this.cmsBlogRepository.update(blog.id, updateData);
// // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
// // //     return this.enrichBlog(updatedBlog);
// // //   }

// // //   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
// // //     if (image && !createCmsBlogDto?.image_alt?.trim()) {
// // //       throw new BadRequestException('Featured image alt text is required');
// // //     }

// // //     const categoryId = this.parseOptionalId(createCmsBlogDto.category_id, 'Category');
// // //     const authorId = this.parseOptionalId(createCmsBlogDto.author_id, 'Author');
// // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // //     const seo_content = {
// // //       slug: '',
// // //       canonical_url: '',
// // //       meta_title: '',
// // //       meta_description: '',
// // //       meta_keywords: '',
// // //       custom_code: '',
// // //       meta_robots_index: 'index',
// // //       meta_robots_follow: 'follow',
// // //       include_in_sitemap: true,
// // //       sitemap_change_frequency: 'weekly',
// // //       sitemap_priority: '0.64',
// // //     };

// // //     const newBlog = this.cmsBlogRepository.create({
// // //       ...createCmsBlogDto,
// // //       category_id: categoryId ?? null,
// // //       author_id: authorId ?? null,
// // //       tags: this.parseTags(createCmsBlogDto.tags),
// // //       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
// // //       image: image || null,
// // //       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
// // //       seo_content,
// // //     });

// // //     const savedBlog = await this.cmsBlogRepository.save(newBlog);
// // //     return this.enrichBlog(savedBlog);
// // //   }

// // //   async findAll() {
// // //     const blogs = await this.cmsBlogRepository.find({
// // //       where: { status: CmsStatus.Published },
// // //       order: { id: 'DESC' },
// // //     });
// // //     return this.enrichBlogs(blogs);
// // //   }

// // //   async findAllForCms() {
// // //     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
// // //     return this.enrichBlogs(blogs);
// // //   }

// // //   async findAllRouteList() {
// // //     const blogs = await this.cmsBlogRepository.find({
// // //       where: { status: CmsStatus.Published },
// // //       order: { id: 'DESC' },
// // //       select: ['id', 'title', 'seo_content', 'status'],
// // //     });

// // //     return blogs
// // //       .filter((blog) => blog.seo_content && blog.seo_content.slug)
// // //       .map((blog) => ({
// // //         source: `/${blog.seo_content.slug}`,
// // //         destination: `/blog-detail?id=${blog.id}`,
// // //       }));
// // //   }

// // //   async findOne(id: number) {
// // //     const blog = await this.cmsBlogRepository.findOne({
// // //       where: { id, status: CmsStatus.Published },
// // //     });
// // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // //     return this.enrichBlog(blog);
// // //   }

// // //   async findOneBySlug(slug: string) {
// // //     const blog = await this.cmsBlogRepository
// // //       .createQueryBuilder('blog')
// // //       .where("blog.seo_content ->> '$.slug' = :slug", { slug })
// // //       .andWhere('blog.status = :status', { status: CmsStatus.Published })
// // //       .getOne();

// // //     if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
// // //     return this.enrichBlog(blog);
// // //   }

// // //   async update(
// // //     id: number,
// // //     updateCmsBlogDto: UpdateCmsBlogDto,
// // //     image: string,
// // //     user?: any,
// // //   ) {
// // //     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
// // //     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //     const categoryId = updateCmsBlogDto.category_id !== undefined
// // //       ? this.parseOptionalId(updateCmsBlogDto.category_id, 'Category')
// // //       : undefined;
// // //     const authorId = updateCmsBlogDto.author_id !== undefined
// // //       ? this.parseOptionalId(updateCmsBlogDto.author_id, 'Author')
// // //       : undefined;

// // //     await this.validateTaxonomyAssignments(categoryId, authorId);

// // //     // Manual Updates ALWAYS trigger a strict backup history.
// // //     await this.createBackupVersion(existingBlog);

// // //     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

// // //     if ((image || existingBlog.image) && !resolvedImageAlt) {
// // //       throw new BadRequestException('Featured image alt text is required');
// // //     }

// // //     const updateData: Record<string, any> = { ...updateCmsBlogDto };
// // //     // Remove these raw multipart values; add back normalized values below.
// // //     delete updateData.category_id;
// // //     delete updateData.author_id;
// // //     delete updateData.tags;
// // //     updateData.image_alt = resolvedImageAlt;
// // //     updateData.status = resolvePublishStatus(
// // //       updateCmsBlogDto?.status ?? existingBlog.status,
// // //       user,
// // //     );

// // //     if (updateCmsBlogDto.category_id !== undefined) updateData.category_id = categoryId;
// // //     if (updateCmsBlogDto.author_id !== undefined) updateData.author_id = authorId;
// // //     if (updateCmsBlogDto.tags !== undefined) updateData.tags = this.parseTags(updateCmsBlogDto.tags);
// // //     if (image) updateData.image = image;

// // //     await this.cmsBlogRepository.update(id, updateData);
// // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
// // //     return this.enrichBlog(updatedBlog);
// // //   }

// // //   async updateSeoContent(id: number, seo_content: any, user?: any) {
// // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //     // Keep the existing duplicate-URL guard for blog SEO slugs.
// // //     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
// // //     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
// // //     if (nextSlug && nextSlug !== currentSlug) {
// // //       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
// // //     }

// // //     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
// // //       ? CmsStatus.Pending
// // //       : blog.status;

// // //     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
// // //     return {
// // //       message: `SEO content for blog with id ${id} has been updated`,
// // //       status: nextStatus,
// // //     };
// // //   }

// // //   async remove(id: number, user?: any) {
// // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //     await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
// // //     await this.cmsBlogRepository.softDelete(id);
// // //     return { message: `Blog with id ${id} has been moved to Trash` };
// // //   }

// // //   /** Paginated published posts for a category landing page. */
// // //   async findCategoryPosts(
// // //     slug: string,
// // //     page: number | string = 1,
// // //     limit: number | string = 9,
// // //   ) {
// // //     const category = await this.categoryRepository.findOneBy({ slug });
// // //     if (!category) throw new NotFoundException('Blog category not found');

// // //     const requestedPage = Math.floor(Number(page));
// // //     const requestedLimit = Math.floor(Number(limit));
// // //     const safePage = Number.isFinite(requestedPage) && requestedPage > 0
// // //       ? requestedPage
// // //       : 1;
// // //     const safeLimit = Number.isFinite(requestedLimit) && requestedLimit > 0
// // //       ? Math.min(requestedLimit, 30)
// // //       : 9;

// // //     const [blogs, total] = await this.cmsBlogRepository.findAndCount({
// // //       where: {
// // //         category_id: category.id,
// // //         status: CmsStatus.Published,
// // //       },
// // //       order: { published_on: 'DESC', id: 'DESC' },
// // //       skip: (safePage - 1) * safeLimit,
// // //       take: safeLimit,
// // //     });

// // //     return {
// // //       category,
// // //       posts: await this.enrichBlogs(blogs),
// // //       page: safePage,
// // //       limit: safeLimit,
// // //       total,
// // //       totalPages: Math.ceil(total / safeLimit),
// // //     };
// // //   }

// // //   async getVersions(blogId: number) {
// // //     return this.cmsBlogVersionRepository.find({
// // //       where: { blogId },
// // //       order: { savedAt: 'DESC' },
// // //     });
// // //   }

// // //   async restoreVersion(blogId: number, versionId: number, user?: any) {
// // //     const version = await this.cmsBlogVersionRepository.findOne({
// // //       where: { id: versionId, blogId },
// // //     });

// // //     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

// // //     const restoreData: UpdateCmsBlogDto = {
// // //       title: version.title,
// // //       description: version.description,
// // //       writer_name: version.writer_name,
// // //       image_alt: version.image_alt,
// // //       category_id: version.category_id ?? null,
// // //       author_id: version.author_id ?? null,
// // //       tags: Array.isArray(version.tags) ? version.tags : [],
// // //       status: version.status,
// // //       published_on: version.published_on,
// // //     };

// // //     return this.update(blogId, restoreData, version.image, user);
// // //   }
// // // }




// // // import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
// // // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // // import { InjectRepository } from '@nestjs/typeorm';
// // // import { CmsBlog } from './entities/cms_blog.entity';
// // // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // // import { Repository } from 'typeorm';
// // // import { CmsStatus } from '../auth/enums/cms-status.enum';
// // // import { canPublishCmsContent, resolvePublishStatus } from '../auth/utils/cms-access.util';
// // // import { assertUrlAvailable, normalizeSlug } from '../url-check/url-check.util';

// // // @Injectable()
// // // export class CmsBlogService {
// // //   constructor(
// // //     @InjectRepository(CmsBlog)
// // //     private readonly cmsBlogRepository: Repository<CmsBlog>,
// // //     @InjectRepository(CmsBlogVersion)
// // //     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
// // //   ) { }

// // //   private formatBlog(blog: CmsBlog | null) {
// // //   if (!blog) return null;
// // //   const baseUrl = process.env.BASE_URL || 'http://localhost:9999';
// // //   const imagePath = blog.image && !blog.image.startsWith('http') 
// // //       ? `${baseUrl}/uploads/blog/${blog.image}` 
// // //       : blog.image;
// // //   return { ...blog, image: imagePath };
// // // }

// // //   // --- REUSABLE BACKUP FUNCTION ---
// // //   private async createBackupVersion(blog: CmsBlog) {
// // //     const backup = this.cmsBlogVersionRepository.create({
// // //       blogId: blog.id,
// // //       title: blog.title || 'Untitled',
// // //       writer_name: blog.writer_name || '',
// // //       description: blog.description || '',
// // //       image: blog.image,
// // //       image_alt: blog.image_alt,
// // //       status: blog.status,
// // //       seo_content: blog.seo_content,
// // //       published_on: blog.published_on
// // //     });
// // //     await this.cmsBlogVersionRepository.save(backup);

// // //     // Enforce Max 3 Backups
// // //     const versions = await this.cmsBlogVersionRepository.find({
// // //         where: { blogId: blog.id },
// // //         order: { savedAt: 'ASC' } // Oldest first
// // //     });
    
// // //     if (versions.length > 3) {
// // //         const versionsToDelete = versions.slice(0, versions.length - 3);
// // //         await this.cmsBlogVersionRepository.remove(versionsToDelete);
// // //     }
// // //   }

// // //   // --- SMART AUTO-SAVE LOGIC ---
// // //   async autoSave(autoSaveDto: any, image: string, user?: any) {
// // //     const { id, ...data } = autoSaveDto;
// // //     let blogId = id ? Number(id) : null;
// // //     let blog = null;

// // //     if (blogId) {
// // //         blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
// // //     }

// // //     if (!blog) {
// // //         // 1. Create a brand new draft so progress is NEVER lost on new blogs
// // //         const seo_content = {
// // //           slug: "", canonical_url: "", meta_title: "", meta_description: "",
// // //           meta_keywords: "", custom_code: "", meta_robots_index: "index",
// // //           meta_robots_follow: "follow", include_in_sitemap: true,
// // //           sitemap_change_frequency: "weekly", sitemap_priority: "0.64"
// // //         };

// // //         blog = this.cmsBlogRepository.create({
// // //             // ...data,
// // //             // title: data.title || 'Untitled Draft',
// // //             published_on: data.published_on || null,
// // //             image_alt: data.image_alt || null,
// // //             title: data.title || 'Untitled Draft',
// // //             description: data.description || '',
// // //             writer_name: data.writer_name || 'Admin',
// // //             status: CmsStatus.Draft, // Hardcode as draft for unsaved new entries
// // //             image: image || null,
// // //             seo_content,
// // //         });
// // //         await this.cmsBlogRepository.save(blog);
// // //         return this.formatBlog(blog);
// // //     } else {
// // //         // 2. Update existing blog draft
// // //         const lastVersion = await this.cmsBlogVersionRepository.findOne({
// // //             where: { blogId: blog.id },
// // //             order: { savedAt: 'DESC' }
// // //         });
        
// // //         // Prevent background auto-saves from eating up all 3 backup slots instantly.
// // //         // It will only create a new historic version if 5 minutes have passed.
// // //         const FIVE_MINUTES = 5 * 60 * 1000;
// // //         const now = new Date().getTime();
// // //         const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;
        
// // //         if (now - lastSavedAt > FIVE_MINUTES) {
// // //             await this.createBackupVersion(blog);
// // //         }

// // //         // const updateData: any = { ...data };
// // //                 const updateData: any = {
// // //             title: data.title,
// // //             description: data.description,
// // //             writer_name: data.writer_name,
// // //             published_on: data.published_on,
// // //             image_alt: data.image_alt,
// // //         };
// // //         Object.keys(updateData).forEach((k) => updateData[k] === undefined && delete updateData[k]);
// // //         if (image) updateData.image = image;

// // //         await this.cmsBlogRepository.update(blog.id, updateData);
// // //         const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
// // //         return this.formatBlog(updatedBlog);
// // //     }
// // //   }

// // //   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
// // //     if (image && !createCmsBlogDto?.image_alt?.trim()) {
// // //       throw new BadRequestException('Featured image alt text is required');
// // //     }

// // //     const seo_content = {
// // //       slug: "", canonical_url: "", meta_title: "", meta_description: "",
// // //       meta_keywords: "", custom_code: "", meta_robots_index: "index",
// // //       meta_robots_follow: "follow", include_in_sitemap: true,
// // //       sitemap_change_frequency: "weekly", sitemap_priority: "0.64"
// // //     };

// // //     const newBlog = this.cmsBlogRepository.create({
// // //       ...createCmsBlogDto,
// // //       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
// // //       image,
// // //       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
// // //       seo_content,
// // //     });

// // //     await this.cmsBlogRepository.save(newBlog);
// // //     return this.formatBlog(newBlog);
// // //   }

// // //   async findAll() {
// // //     const blogs = await this.cmsBlogRepository.find({
// // //       where: { status: CmsStatus.Published }, order: { id: 'DESC' },
// // //     });
// // //     return blogs.map((blog) => this.formatBlog(blog));
// // //   }

// // //   async findAllForCms() {
// // //     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
// // //     return blogs.map((blog) => this.formatBlog(blog));
// // //   }

// // //   async findAllRouteList() {
// // //     const blogs = await this.cmsBlogRepository.find({
// // //       where: { status: CmsStatus.Published }, order: { id: 'DESC' },
// // //       select: ['id', 'title', 'seo_content', 'status'],
// // //     });

// // //     return blogs.filter(blog => blog.seo_content && blog.seo_content.slug).map(blog => ({
// // //       source: `/${blog.seo_content.slug}`, destination: `/blog-detail?id=${blog.id}`,
// // //     }));
// // //   }

// // //   async findOne(id: number) {
// // //     const blog = await this.cmsBlogRepository.findOne({
// // //       where: { id, status: CmsStatus.Published },
// // //     });
// // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // //     return this.formatBlog(blog);
// // //   }

// // //   async findOneBySlug(slug: string) {
// // //   const blog = await this.cmsBlogRepository.createQueryBuilder('blog')
// // //     .where("blog.seo_content ->> '$.slug' = :slug", { slug })
// // //     .andWhere('blog.status = :status', { status: CmsStatus.Published })
// // //     .getOne();

// // //   if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
// // //   return this.formatBlog(blog);
// // // }

// // //   async update(id: number, updateCmsBlogDto: UpdateCmsBlogDto, image: string, user?: any) {
// // //     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
// // //     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //     // Manual Updates ALWAYS trigger a strict backup history
// // //     await this.createBackupVersion(existingBlog);

// // //     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

// // //     if ((image || existingBlog.image) && !resolvedImageAlt) {
// // //       throw new BadRequestException('Featured image alt text is required');
// // //     }

// // //     const updateData: Partial<UpdateCmsBlogDto & { image: string }> = {
// // //       ...updateCmsBlogDto,
// // //       image_alt: resolvedImageAlt,
// // //       status: resolvePublishStatus(updateCmsBlogDto?.status ?? existingBlog.status, user),
// // //     };

// // //     if (image) updateData.image = image;

// // //     await this.cmsBlogRepository.update(id, updateData);
// // //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
// // //     return this.formatBlog(updatedBlog);
// // //   }

// // //   // async updateSeoContent(id: number, seo_content: any, user?: any) {
// // //   //   const blog = await this.cmsBlogRepository.findOneBy({ id });
// // //   //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //   async updateSeoContent(id: number, seo_content: any, user?: any) {
// // //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// // //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// // //     // Duplicate URL guard: only when the slug is being changed to something new
// // //     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
// // //     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
// // //     if (nextSlug && nextSlug !== currentSlug) {
// // //       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
// // //     }
    
// // //     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
// // //         ? CmsStatus.Pending : blog.status;
        
// // //     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
// // //     return { message: `SEO content for blog with id ${id} has been updated`, status: nextStatus };
// // //   }

// // //   // async remove(id: number) {
// // //   //   const blog = await this.cmsBlogRepository.findOneBy({ id });
// // //   //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // //   //   await this.cmsBlogRepository.delete(id);
// // //   //   return { message: `Blog with id ${id} has been removed` };
// // //   // }

// // //   async remove(id: number, user?: any) {
// // //       const blog = await this.cmsBlogRepository.findOneBy({ id });
// // //       if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// // //       await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
// // //       await this.cmsBlogRepository.softDelete(id);
// // //       return { message: `Blog with id ${id} has been moved to Trash` };
// // //     }

// // //   async getVersions(blogId: number) {
// // //     return await this.cmsBlogVersionRepository.find({
// // //       where: { blogId },
// // //       order: { savedAt: 'DESC' }, 
// // //     });
// // //   }

// // //   async restoreVersion(blogId: number, versionId: number, user?: any) {
// // //     const version = await this.cmsBlogVersionRepository.findOne({
// // //       where: { id: versionId, blogId },
// // //     });

// // //     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

// // //     const restoreData = {
// // //         title: version.title,
// // //         description: version.description,
// // //         writer_name: version.writer_name,
// // //         image_alt: version.image_alt,
// // //         status: version.status,
// // //         published_on: version.published_on
// // //     };

// // //     return await this.update(blogId, restoreData, version.image, user);
// // //   }
// // // }




// // import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
// // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { In, Repository } from 'typeorm';
// // import { CmsBlog } from './entities/cms_blog.entity';
// // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
// // import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';
// // import { BlogListingPage } from './entities/blog-listing-page.entity';
// // import { SeoTag } from '../seo_tag/entities/seo_tag.entity';
// // import { Role } from '../auth/enums/role.enum';
// // import { CmsStatus } from '../auth/enums/cms-status.enum';
// // import {
// //   canPublishCmsContent,
// //   ensureCmsDeletePermission,
// //   resolvePublishStatus,
// // } from '../auth/utils/cms-access.util';
// // import {
// //   assertUrlAvailable,
// //   normalizeSlug,
// // } from '../url-check/url-check.util';

// // @Injectable()
// // export class CmsBlogService {
// //   constructor(
// //     @InjectRepository(CmsBlog)
// //     private readonly cmsBlogRepository: Repository<CmsBlog>,
// //     @InjectRepository(CmsBlogVersion)
// //     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
// //     @InjectRepository(BlogCategory)
// //     private readonly categoryRepository: Repository<BlogCategory>,
// //     @InjectRepository(BlogAuthor)
// //     private readonly authorRepository: Repository<BlogAuthor>,
// //     @InjectRepository(BlogListingPage)
// //     private readonly listingPageRepository: Repository<BlogListingPage>,
// //   ) {}

// //   /**
// //    * Convert an uploaded filename into the same public URL format used by the
// //    * existing blog image API. Full URLs and root-relative paths are preserved.
// //    */
// //   private formatUploadImage(filePath: string | null | undefined): string | null {
// //     if (!filePath) return null;

// //     const path = String(filePath).trim();
// //     if (!path) return null;
// //     if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('/')) {
// //       return path;
// //     }

// //     const baseUrl = (process.env.BASE_URL || 'http://localhost:9999').replace(/\/+$/, '');
// //     const relativePath = path.startsWith('uploads/')
// //       ? path
// //       : `uploads/blog/${path}`;

// //     return `${baseUrl}/${relativePath}`;
// //   }

// //   private formatBlog(blog: CmsBlog | null) {
// //     if (!blog) return null;

// //     return {
// //       ...blog,
// //       image: this.formatUploadImage(blog.image),
// //     };
// //   }

// //   /**
// //    * Normalize the optional IDs received from JSON or multipart FormData.
// //    * An omitted value is kept as undefined (do not change it on an update),
// //    * while null/blank means that the assignment should be cleared.
// //    */
// //   private parseOptionalId(value: unknown, fieldLabel: string): number | null | undefined {
// //     if (value === undefined) return undefined;
// //     if (value === null || (typeof value === 'string' && value.trim() === '')) {
// //       return null;
// //     }

// //     const id = Number(value);
// //     if (!Number.isSafeInteger(id) || id <= 0) {
// //       throw new BadRequestException(`${fieldLabel} must be a valid ID`);
// //     }

// //     return id;
// //   }

// //   /**
// //    * Tags are stored as a JSON array of names on cms_blog. Accept arrays from
// //    * JSON requests and JSON/comma-separated strings from multipart FormData.
// //    */
// //   private parseTags(value: unknown): string[] {
// //     if (value === undefined || value === null || value === '') return [];

// //     let values: unknown[];

// //     if (Array.isArray(value)) {
// //       values = value;
// //     } else if (typeof value === 'string') {
// //       const trimmed = value.trim();
// //       if (!trimmed) return [];

// //       try {
// //         const parsed: unknown = JSON.parse(trimmed);
// //         values = Array.isArray(parsed) ? parsed : [trimmed];
// //       } catch {
// //         values = trimmed.split(',');
// //       }
// //     } else {
// //       values = [value];
// //     }

// //     const uniqueTags = new Map<string, string>();
// //     for (const item of values) {
// //       const tagName = String(item ?? '').trim();
// //       if (!tagName) continue;

// //       const key = tagName.toLocaleLowerCase();
// //       if (!uniqueTags.has(key)) uniqueTags.set(key, tagName);
// //     }

// //     return Array.from(uniqueTags.values());
// //   }

// //   private async validateTaxonomyAssignments(
// //     categoryId: number | null | undefined,
// //     authorId: number | null | undefined,
// //   ): Promise<void> {
// //     const [category, author] = await Promise.all([
// //       categoryId ? this.categoryRepository.findOneBy({ id: categoryId }) : Promise.resolve(null),
// //       authorId ? this.authorRepository.findOneBy({ id: authorId }) : Promise.resolve(null),
// //     ]);

// //     if (categoryId && !category) {
// //       throw new BadRequestException('The selected blog category does not exist');
// //     }
// //     if (authorId && !author) {
// //       throw new BadRequestException('The selected blog author does not exist');
// //     }
// //   }

// //   private toEnrichedBlog(
// //     blog: CmsBlog,
// //     category: BlogCategory | null,
// //     author: BlogAuthor | null,
// //   ) {
// //     const formattedAuthor = author
// //       ? {
// //           ...author,
// //           photo: this.formatUploadImage(author.photo),
// //         }
// //       : null;

// //     return {
// //       ...this.formatBlog(blog),
// //       category,
// //       category_name: category?.name || null,
// //       category_slug: category?.slug || null,
// //       author: formattedAuthor,
// //       tags: Array.isArray(blog.tags) ? blog.tags : [],
// //     };
// //   }

// //   private async enrichBlog(blog: CmsBlog | null) {
// //     if (!blog) return null;

// //     const [category, author] = await Promise.all([
// //       blog.category_id
// //         ? this.categoryRepository.findOneBy({ id: blog.category_id })
// //         : Promise.resolve(null),
// //       blog.author_id
// //         ? this.authorRepository.findOneBy({ id: blog.author_id })
// //         : Promise.resolve(null),
// //     ]);

// //     return this.toEnrichedBlog(blog, category, author);
// //   }

// //   /** Batch-load taxonomy records to avoid one category/author query per row. */
// //   private async enrichBlogs(blogs: CmsBlog[]) {
// //     if (!blogs.length) return [];

// //     const categoryIds = Array.from(
// //       new Set(blogs.map((blog) => blog.category_id).filter((id): id is number => !!id)),
// //     );
// //     const authorIds = Array.from(
// //       new Set(blogs.map((blog) => blog.author_id).filter((id): id is number => !!id)),
// //     );

// //     const [categories, authors] = await Promise.all([
// //       categoryIds.length
// //         ? this.categoryRepository.find({ where: { id: In(categoryIds) } })
// //         : Promise.resolve([]),
// //       authorIds.length
// //         ? this.authorRepository.find({ where: { id: In(authorIds) } })
// //         : Promise.resolve([]),
// //     ]);

// //     const categoriesById = new Map(categories.map((category) => [category.id, category]));
// //     const authorsById = new Map(authors.map((author) => [author.id, author]));

// //     return blogs.map((blog) =>
// //       this.toEnrichedBlog(
// //         blog,
// //         blog.category_id ? categoriesById.get(blog.category_id) || null : null,
// //         blog.author_id ? authorsById.get(blog.author_id) || null : null,
// //       ),
// //     );
// //   }

// //   // --- REUSABLE BACKUP FUNCTION ---
// //   private async createBackupVersion(blog: CmsBlog) {
// //     const backup = this.cmsBlogVersionRepository.create({
// //       blogId: blog.id,
// //       title: blog.title || 'Untitled',
// //       writer_name: blog.writer_name || '',
// //       description: blog.description || '',
// //       image: blog.image,
// //       image_alt: blog.image_alt,
// //       category_id: blog.category_id ?? null,
// //       author_id: blog.author_id ?? null,
// //       tags: Array.isArray(blog.tags) ? [...blog.tags] : [],
// //       status: blog.status,
// //       seo_content: blog.seo_content,
// //       published_on: blog.published_on,
// //     });

// //     await this.cmsBlogVersionRepository.save(backup);

// //     // Enforce the existing maximum of three backups per blog.
// //     const versions = await this.cmsBlogVersionRepository.find({
// //       where: { blogId: blog.id },
// //       order: { savedAt: 'ASC' },
// //     });

// //     if (versions.length > 3) {
// //       const versionsToDelete = versions.slice(0, versions.length - 3);
// //       await this.cmsBlogVersionRepository.remove(versionsToDelete);
// //     }
// //   }

// //   // --- SMART AUTO-SAVE LOGIC ---
// //   async autoSave(autoSaveDto: any, image: string, user?: any) {
// //     const { id, ...data } = autoSaveDto || {};
// //     const blogId = id ? Number(id) : null;
// //     let blog: CmsBlog | null = null;

// //     if (blogId && Number.isSafeInteger(blogId) && blogId > 0) {
// //       blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
// //     }

// //     if (!blog) {
// //       // Keep the existing behavior: autosave creates a draft for a new blog.
// //       const categoryId = this.parseOptionalId(data.category_id, 'Category');
// //       const authorId = this.parseOptionalId(data.author_id, 'Author');
// //       await this.validateTaxonomyAssignments(categoryId, authorId);

// //       const seo_content = {
// //         slug: '',
// //         canonical_url: '',
// //         meta_title: '',
// //         meta_description: '',
// //         meta_keywords: '',
// //         custom_code: '',
// //         meta_robots_index: 'index',
// //         meta_robots_follow: 'follow',
// //         include_in_sitemap: true,
// //         sitemap_change_frequency: 'weekly',
// //         sitemap_priority: '0.64',
// //       };

// //       const newDraft = this.cmsBlogRepository.create({
// //         published_on: data.published_on || null,
// //         image_alt: data.image_alt || null,
// //         title: data.title || 'Untitled Draft',
// //         description: data.description || '',
// //         writer_name: data.writer_name || 'Admin',
// //         status: CmsStatus.Draft,
// //         image: image || null,
// //         category_id: categoryId ?? null,
// //         author_id: authorId ?? null,
// //         tags: this.parseTags(data.tags),
// //         seo_content,
// //       });

// //       const savedDraft = await this.cmsBlogRepository.save(newDraft);
// //       return this.enrichBlog(savedDraft);
// //     }

// //     const categoryId = data.category_id !== undefined
// //       ? this.parseOptionalId(data.category_id, 'Category')
// //       : undefined;
// //     const authorId = data.author_id !== undefined
// //       ? this.parseOptionalId(data.author_id, 'Author')
// //       : undefined;
// //     await this.validateTaxonomyAssignments(categoryId, authorId);

// //     // Preserve the existing five-minute autosave backup throttling.
// //     const lastVersion = await this.cmsBlogVersionRepository.findOne({
// //       where: { blogId: blog.id },
// //       order: { savedAt: 'DESC' },
// //     });

// //     const FIVE_MINUTES = 5 * 60 * 1000;
// //     const now = Date.now();
// //     const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;

// //     if (now - lastSavedAt > FIVE_MINUTES) {
// //       await this.createBackupVersion(blog);
// //     }

// //     const updateData: Record<string, any> = {
// //       title: data.title,
// //       description: data.description,
// //       writer_name: data.writer_name,
// //       published_on: data.published_on,
// //       image_alt: data.image_alt,
// //     };

// //     if (data.category_id !== undefined) updateData.category_id = categoryId;
// //     if (data.author_id !== undefined) updateData.author_id = authorId;
// //     if (data.tags !== undefined) updateData.tags = this.parseTags(data.tags);

// //     Object.keys(updateData).forEach((key) => {
// //       if (updateData[key] === undefined) delete updateData[key];
// //     });

// //     if (image) updateData.image = image;

// //     await this.cmsBlogRepository.update(blog.id, updateData);
// //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
// //     return this.enrichBlog(updatedBlog);
// //   }

// //   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
// //     if (image && !createCmsBlogDto?.image_alt?.trim()) {
// //       throw new BadRequestException('Featured image alt text is required');
// //     }

// //     const categoryId = this.parseOptionalId(createCmsBlogDto.category_id, 'Category');
// //     const authorId = this.parseOptionalId(createCmsBlogDto.author_id, 'Author');
// //     await this.validateTaxonomyAssignments(categoryId, authorId);

// //     const seo_content = {
// //       slug: '',
// //       canonical_url: '',
// //       meta_title: '',
// //       meta_description: '',
// //       meta_keywords: '',
// //       custom_code: '',
// //       meta_robots_index: 'index',
// //       meta_robots_follow: 'follow',
// //       include_in_sitemap: true,
// //       sitemap_change_frequency: 'weekly',
// //       sitemap_priority: '0.64',
// //     };

// //     const newBlog = this.cmsBlogRepository.create({
// //       ...createCmsBlogDto,
// //       category_id: categoryId ?? null,
// //       author_id: authorId ?? null,
// //       tags: this.parseTags(createCmsBlogDto.tags),
// //       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
// //       image: image || null,
// //       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
// //       seo_content,
// //     });

// //     const savedBlog = await this.cmsBlogRepository.save(newBlog);
// //     return this.enrichBlog(savedBlog);
// //   }

// //   async findAll() {
// //     const blogs = await this.cmsBlogRepository.find({
// //       where: { status: CmsStatus.Published },
// //       order: { id: 'DESC' },
// //     });
// //     return this.enrichBlogs(blogs);
// //   }

// //   async findAllForCms() {
// //     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
// //     return this.enrichBlogs(blogs);
// //   }

// //   async findAllRouteList() {
// //     const blogs = await this.cmsBlogRepository.find({
// //       where: { status: CmsStatus.Published },
// //       order: { id: 'DESC' },
// //       select: ['id', 'title', 'seo_content', 'status'],
// //     });

// //     return blogs
// //       .filter((blog) => blog.seo_content && blog.seo_content.slug)
// //       .map((blog) => ({
// //         source: `/${blog.seo_content.slug}`,
// //         destination: `/blog-detail?id=${blog.id}`,
// //       }));
// //   }

// //   async findOne(id: number) {
// //     const blog = await this.cmsBlogRepository.findOne({
// //       where: { id, status: CmsStatus.Published },
// //     });
// //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
// //     return this.enrichBlog(blog);
// //   }

// //   async findOneBySlug(slug: string) {
// //     const blog = await this.cmsBlogRepository
// //       .createQueryBuilder('blog')
// //       .where("blog.seo_content ->> '$.slug' = :slug", { slug })
// //       .andWhere('blog.status = :status', { status: CmsStatus.Published })
// //       .getOne();

// //     if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
// //     return this.enrichBlog(blog);
// //   }

// //   async update(
// //     id: number,
// //     updateCmsBlogDto: UpdateCmsBlogDto,
// //     image: string,
// //     user?: any,
// //   ) {
// //     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
// //     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

// //     const categoryId = updateCmsBlogDto.category_id !== undefined
// //       ? this.parseOptionalId(updateCmsBlogDto.category_id, 'Category')
// //       : undefined;
// //     const authorId = updateCmsBlogDto.author_id !== undefined
// //       ? this.parseOptionalId(updateCmsBlogDto.author_id, 'Author')
// //       : undefined;

// //     await this.validateTaxonomyAssignments(categoryId, authorId);

// //     // Manual Updates ALWAYS trigger a strict backup history.
// //     await this.createBackupVersion(existingBlog);

// //     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

// //     if ((image || existingBlog.image) && !resolvedImageAlt) {
// //       throw new BadRequestException('Featured image alt text is required');
// //     }

// //     const updateData: Record<string, any> = { ...updateCmsBlogDto };
// //     // Remove these raw multipart values; add back normalized values below.
// //     delete updateData.category_id;
// //     delete updateData.author_id;
// //     delete updateData.tags;
// //     updateData.image_alt = resolvedImageAlt;
// //     updateData.status = resolvePublishStatus(
// //       updateCmsBlogDto?.status ?? existingBlog.status,
// //       user,
// //     );

// //     if (updateCmsBlogDto.category_id !== undefined) updateData.category_id = categoryId;
// //     if (updateCmsBlogDto.author_id !== undefined) updateData.author_id = authorId;
// //     if (updateCmsBlogDto.tags !== undefined) updateData.tags = this.parseTags(updateCmsBlogDto.tags);
// //     if (image) updateData.image = image;

// //     await this.cmsBlogRepository.update(id, updateData);
// //     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
// //     return this.enrichBlog(updatedBlog);
// //   }

// //   /** Bulk operations retain blog version history and validate category IDs. */
// //   async bulkAction(body: any, user?: any) {
// //     const ids = Array.isArray(body?.ids) ? Array.from(new Set(body.ids.map((value: any) => Number(value)))) : [];
// //     if (
// //     !ids.length ||
// //     ids.length > 500 ||
// //     ids.some(
// //         (id: unknown) =>
// //             typeof id !== 'number' ||
// //             !Number.isSafeInteger(id) ||
// //             id <= 0
// //     )
// // ) {
// //     throw new BadRequestException('Select between 1 and 500 valid blogs.');
// // }
// //     const action = String(body?.action || '').trim().toLowerCase();
// //     if (String(user?.role || '').toLowerCase() === Role.SEO.toLowerCase() && action !== 'seo') {
// //       throw new ForbiddenException('SEO users can only apply bulk SEO updates to blogs.');
// //     }
// //     const blogs = await this.cmsBlogRepository.find({ where: { id: In(ids) } });
// //     if (blogs.length !== ids.length) throw new NotFoundException('One or more selected blogs no longer exist. Refresh and try again.');

// //     if (action === 'publish' || action === 'unpublish') {
// //       if (!canPublishCmsContent(user)) throw new ForbiddenException('You do not have permission to publish or unpublish blogs.');
// //       for (const blog of blogs) { await this.createBackupVersion(blog); blog.status = action === 'publish' ? CmsStatus.Published : CmsStatus.Draft; }
// //       await this.cmsBlogRepository.save(blogs);
// //       return { message: `${blogs.length} blog(s) ${action === 'publish' ? 'published' : 'unpublished'}.`, affected: blogs.length };
// //     }
// //     if (action === 'trash') {
// //       ensureCmsDeletePermission(user);
// //       await this.cmsBlogRepository.update({ id: In(ids) }, { deleted_by: user?.username ?? null });
// //       await this.cmsBlogRepository.softDelete({ id: In(ids) });
// //       return { message: `${blogs.length} blog(s) moved to Trash.`, affected: blogs.length };
// //     }
// //     if (action === 'category') {
// //       const categoryId = this.parseOptionalId(body?.category_id, 'Category');
// //       if (!categoryId) throw new BadRequestException('Select a category.');
// //       await this.validateTaxonomyAssignments(categoryId, undefined);
// //       for (const blog of blogs) { await this.createBackupVersion(blog); blog.category_id = categoryId; }
// //       await this.cmsBlogRepository.save(blogs);
// //       return { message: `Category updated for ${blogs.length} blog(s).`, affected: blogs.length };
// //     }
// //     if (action === 'seo') {
// //       const input = body?.seo && typeof body.seo === 'object' ? body.seo : {};
// //       const fields: Record<string, any> = {};
// //       for (const key of ['meta_title','meta_description','keywords','meta_robots','og_title','og_description','og_image','sitemap_change_frequency']) if (typeof input[key] === 'string' && input[key].trim() !== '') fields[key] = input[key].trim();
// //       if (input.include_in_sitemap === true || input.include_in_sitemap === false) fields.include_in_sitemap = input.include_in_sitemap;
// //       if (input.sitemap_priority !== undefined && input.sitemap_priority !== '') {
// //         const priority = Number(input.sitemap_priority);
// //         if (!Number.isFinite(priority) || priority < 0 || priority > 1) throw new BadRequestException('Sitemap priority must be between 0 and 1.');
// //         fields.sitemap_priority = priority.toFixed(1);
// //       }
// //       if (!Object.keys(fields).length) throw new BadRequestException('Enter at least one SEO field to update.');
// //       if (fields.meta_title?.length > 65) throw new BadRequestException('Meta title must be 65 characters or less.');
// //       if (fields.meta_description?.length > 160) throw new BadRequestException('Meta description must be 160 characters or less.');
// //       if (fields.og_title?.length > 65) throw new BadRequestException('OG title must be 65 characters or less.');
// //       if (fields.og_description?.length > 200) throw new BadRequestException('OG description must be 200 characters or less.');
// //       const seoRepo = this.cmsBlogRepository.manager.getRepository(SeoTag);
// //       for (const blog of blogs) {
// //         const legacy = { ...(blog.seo_content || {}) };
// //         if (fields.meta_title !== undefined) legacy.meta_title = fields.meta_title;
// //         if (fields.meta_description !== undefined) legacy.meta_description = fields.meta_description;
// //         if (fields.keywords !== undefined) legacy.meta_keywords = fields.keywords;
// //         if (fields.og_title !== undefined) legacy.og_title = fields.og_title;
// //         if (fields.og_description !== undefined) legacy.og_description = fields.og_description;
// //         if (fields.og_image !== undefined) legacy.og_image = fields.og_image;
// //         if (fields.include_in_sitemap !== undefined) legacy.include_in_sitemap = fields.include_in_sitemap;
// //         if (fields.sitemap_change_frequency !== undefined) legacy.sitemap_change_frequency = fields.sitemap_change_frequency;
// //         if (fields.sitemap_priority !== undefined) legacy.sitemap_priority = fields.sitemap_priority;
// //         if (fields.meta_robots !== undefined) {
// //           const [indexRule='index', followRule='follow'] = fields.meta_robots.split(',').map((v: string) => v.trim().toLowerCase());
// //           legacy.meta_robots_index = indexRule; legacy.meta_robots_follow = followRule;
// //         }
// //         const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published ? CmsStatus.Pending : blog.status;
// //         blog.seo_content = legacy; blog.status = nextStatus;
// //         await this.cmsBlogRepository.save(blog);
// //         const slug = String(legacy.slug || '').trim().replace(/^\/+|\/+$/g, '');
// //         if (!slug) continue;
// //         const routePath = `/blog/${slug}`;
// //         const candidates = [routePath, `/${slug}`, slug, `https://hcinterior.in${routePath}`];
// //         const tags = await seoRepo.find({ where: candidates.map((page_name) => ({ page_name })) });
// //         const tagFields: Record<string, any> = {};
// //         for (const key of ['meta_title','meta_description','keywords','meta_robots','og_title','og_description','og_image','include_in_sitemap','sitemap_change_frequency','sitemap_priority']) if (fields[key] !== undefined) tagFields[key] = fields[key];
// //         if (!canPublishCmsContent(user)) tagFields.status = 'inactive';
// //         if (tags.length) { tags.forEach((tag) => Object.assign(tag, tagFields)); await seoRepo.save(tags); }
// //         else await seoRepo.save(seoRepo.create({ page_name: routePath, ...tagFields, status: canPublishCmsContent(user) ? 'active' : 'inactive' }));
// //       }
// //       return { message: `SEO fields updated for ${blogs.length} blog(s).`, affected: blogs.length };
// //     }
// //     throw new BadRequestException('Unsupported bulk action for blogs.');
// //   }

// //   async updateSeoContent(id: number, seo_content: any, user?: any) {
// //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// //     // Keep the existing duplicate-URL guard for blog SEO slugs.
// //     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
// //     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
// //     if (nextSlug && nextSlug !== currentSlug) {
// //       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
// //     }

// //     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
// //       ? CmsStatus.Pending
// //       : blog.status;

// //     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
// //     return {
// //       message: `SEO content for blog with id ${id} has been updated`,
// //       status: nextStatus,
// //     };
// //   }

// //   async remove(id: number, user?: any) {
// //     const blog = await this.cmsBlogRepository.findOneBy({ id });
// //     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

// //     await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
// //     await this.cmsBlogRepository.softDelete(id);
// //     return { message: `Blog with id ${id} has been moved to Trash` };
// //   }

// //   // ---------------------------------------------------------------------
// //   // /blog listing pages (CMS-controlled pagination)
// //   // ---------------------------------------------------------------------

// //   /** Admin: every configured listing page, lowest page number first. */
// //   async getListingConfig() {
// //     const pages = await this.listingPageRepository.find({ order: { page_number: 'ASC' } });
// //     return pages.map((p) => ({
// //       page_number: p.page_number,
// //       show_all: !!p.show_all,
// //       post_ids: Array.isArray(p.post_ids) ? p.post_ids : [],
// //     }));
// //   }

// //   /** Admin: replace the whole listing configuration in one go. */
// //   async saveListingConfig(input: any) {
// //     const rows = Array.isArray(input?.pages) ? input.pages : null;
// //     if (!rows) throw new BadRequestException('pages must be an array');
// //     if (rows.length > 100) throw new BadRequestException('A maximum of 100 pages is allowed');

// //     const seen = new Set<number>();
// //     const clean: Array<{ page_number: number; show_all: boolean; post_ids: number[] }> = [];
// //     for (const row of rows) {
// //       const pageNumber = Number(row?.page_number);
// //       if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 9999) {
// //         throw new BadRequestException('Page number must be a whole number between 1 and 9999');
// //       }
// //       if (seen.has(pageNumber)) {
// //         throw new BadRequestException(`Page ${pageNumber} is added more than once`);
// //       }
// //       seen.add(pageNumber);

// //       const showAll = row?.show_all === true || row?.show_all === 'true' || row?.show_all === 1;
// //       const ids = Array.from(
// //         new Set(
// //           (Array.isArray(row?.post_ids) ? row.post_ids : [])
// //             .map((id: any) => Number(id))
// //             .filter((id: number) => Number.isInteger(id) && id > 0),
// //         ),
// //       ) as number[];
// //       if (!showAll && ids.length === 0) {
// //         throw new BadRequestException(`Page ${pageNumber}: select at least one blog or choose "Show all blogs"`);
// //       }
// //       clean.push({ page_number: pageNumber, show_all: showAll, post_ids: showAll ? [] : ids });
// //     }

// //     // A blog can be assigned to only one page.
// //     const owner = new Map<number, number>();
// //     for (const row of clean) {
// //       for (const id of row.post_ids) {
// //         if (owner.has(id) && owner.get(id) !== row.page_number) {
// //           throw new BadRequestException(`Blog #${id} is selected on both page ${owner.get(id)} and page ${row.page_number}`);
// //         }
// //         owner.set(id, row.page_number);
// //       }
// //     }

// //     await this.listingPageRepository.manager.transaction(async (manager) => {
// //       const repo = manager.getRepository(BlogListingPage);
// //       await repo.createQueryBuilder().delete().execute();
// //       if (clean.length) await repo.insert(clean);
// //     });
// //     return this.getListingConfig();
// //   }

// //   /**
// //    * Public: posts for /blog?page=N.
// //    * Only page numbers added in the CMS exist. Anything else (99, 100, "abc",
// //    * "1.5", "-1", "01") throws 404 so pagination can never run unbounded.
// //    * When no page has been configured yet, page 1 lists every published blog
// //    * so the site keeps working until the admin sets pages up.
// //    */
// //   async findListingPage(rawPage: unknown) {
// //     const text = String(rawPage ?? '1').trim();
// //     if (!/^[1-9]\d{0,3}$/.test(text)) throw new NotFoundException('Blog page not found');
// //     const pageNumber = Number(text);

// //     let config = await this.listingPageRepository.find({ order: { page_number: 'ASC' } });
// //     if (!config.length) {
// //       config = [Object.assign(new BlogListingPage(), { page_number: 1, show_all: true, post_ids: [] })];
// //     }
// //     const current = config.find((p) => p.page_number === pageNumber);
// //     if (!current) throw new NotFoundException('Blog page not found');

// //     const published = await this.cmsBlogRepository.find({
// //       where: { status: CmsStatus.Published },
// //       order: { published_on: 'DESC', id: 'DESC' },
// //     });

// //     let pageBlogs: CmsBlog[];
// //     if (current.show_all) {
// //       pageBlogs = published;
// //     } else {
// //       const byId = new Map(published.map((b) => [b.id, b]));
// //       pageBlogs = (current.post_ids || [])
// //         .map((id) => byId.get(Number(id)))
// //         .filter((b): b is CmsBlog => !!b);
// //     }

// //     // Tabs show every category that has a published post, not only this page's.
// //     const usedCategoryIds = Array.from(
// //       new Set(published.map((b) => b.category_id).filter((id): id is number => !!id)),
// //     );
// //     const categories = usedCategoryIds.length
// //       ? await this.categoryRepository.find({
// //           where: { id: In(usedCategoryIds) },
// //           order: { sort_order: 'ASC', name: 'ASC' },
// //         })
// //       : [];

// //     return {
// //       page: pageNumber,
// //       pages: config.map((p) => p.page_number),
// //       posts: await this.enrichBlogs(pageBlogs),
// //       categories,
// //     };
// //   }

// //   /** Paginated published posts for a category landing page. */
// //   async findCategoryPosts(
// //     slug: string,
// //     page: number | string = 1,
// //     limit: number | string = 9,
// //   ) {
// //     const category = await this.categoryRepository.findOneBy({ slug });
// //     if (!category) throw new NotFoundException('Blog category not found');

// //     const requestedPage = Math.floor(Number(page));
// //     const requestedLimit = Math.floor(Number(limit));
// //     const safePage = Number.isFinite(requestedPage) && requestedPage > 0
// //       ? requestedPage
// //       : 1;
// //     const safeLimit = Number.isFinite(requestedLimit) && requestedLimit > 0
// //       ? Math.min(requestedLimit, 30)
// //       : 9;

// //     const [blogs, total] = await this.cmsBlogRepository.findAndCount({
// //       where: {
// //         category_id: category.id,
// //         status: CmsStatus.Published,
// //       },
// //       order: { published_on: 'DESC', id: 'DESC' },
// //       skip: (safePage - 1) * safeLimit,
// //       take: safeLimit,
// //     });

// //     return {
// //       category,
// //       posts: await this.enrichBlogs(blogs),
// //       page: safePage,
// //       limit: safeLimit,
// //       total,
// //       totalPages: Math.ceil(total / safeLimit),
// //     };
// //   }

// //   async getVersions(blogId: number) {
// //     return this.cmsBlogVersionRepository.find({
// //       where: { blogId },
// //       order: { savedAt: 'DESC' },
// //     });
// //   }

// //   async restoreVersion(blogId: number, versionId: number, user?: any) {
// //     const version = await this.cmsBlogVersionRepository.findOne({
// //       where: { id: versionId, blogId },
// //     });

// //     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

// //     const restoreData: UpdateCmsBlogDto = {
// //       title: version.title,
// //       description: version.description,
// //       writer_name: version.writer_name,
// //       image_alt: version.image_alt,
// //       category_id: version.category_id ?? null,
// //       author_id: version.author_id ?? null,
// //       tags: Array.isArray(version.tags) ? version.tags : [],
// //       status: version.status,
// //       published_on: version.published_on,
// //     };

// //     return this.update(blogId, restoreData, version.image, user);
// //   }
// // }





// import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
// import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// import { InjectRepository } from '@nestjs/typeorm';
// import { In, Repository } from 'typeorm';
// import { CmsBlog } from './entities/cms_blog.entity';
// import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
// import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';
// import { BlogListingPage } from './entities/blog-listing-page.entity';
// import { SeoTag } from '../seo_tag/entities/seo_tag.entity';
// import { Role } from '../auth/enums/role.enum';
// import { CmsStatus } from '../auth/enums/cms-status.enum';
// import {
//   canPublishCmsContent,
//   ensureCmsDeletePermission,
//   resolvePublishStatus,
// } from '../auth/utils/cms-access.util';
// import {
//   assertUrlAvailable,
//   normalizeSlug,
// } from '../url-check/url-check.util';

// @Injectable()
// export class CmsBlogService {
//   constructor(
//     @InjectRepository(CmsBlog)
//     private readonly cmsBlogRepository: Repository<CmsBlog>,
//     @InjectRepository(CmsBlogVersion)
//     private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
//     @InjectRepository(BlogCategory)
//     private readonly categoryRepository: Repository<BlogCategory>,
//     @InjectRepository(BlogAuthor)
//     private readonly authorRepository: Repository<BlogAuthor>,
//     @InjectRepository(BlogListingPage)
//     private readonly listingPageRepository: Repository<BlogListingPage>,
//   ) {}

//   /**
//    * Convert an uploaded filename into the same public URL format used by the
//    * existing blog image API. Full URLs and root-relative paths are preserved.
//    */
//   private formatUploadImage(filePath: string | null | undefined): string | null {
//     if (!filePath) return null;

//     const path = String(filePath).trim();
//     if (!path) return null;
//     if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('/')) {
//       return path;
//     }

//     const baseUrl = (process.env.BASE_URL || 'http://localhost:9999').replace(/\/+$/, '');
//     const relativePath = path.startsWith('uploads/')
//       ? path
//       : `uploads/blog/${path}`;

//     return `${baseUrl}/${relativePath}`;
//   }

//   private formatBlog(blog: CmsBlog | null) {
//     if (!blog) return null;

//     return {
//       ...blog,
//       image: this.formatUploadImage(blog.image),
//     };
//   }

//   /**
//    * Normalize the optional IDs received from JSON or multipart FormData.
//    * An omitted value is kept as undefined (do not change it on an update),
//    * while null/blank means that the assignment should be cleared.
//    */
//   private parseOptionalId(value: unknown, fieldLabel: string): number | null | undefined {
//     if (value === undefined) return undefined;
//     if (value === null || (typeof value === 'string' && value.trim() === '')) {
//       return null;
//     }

//     const id = Number(value);
//     if (!Number.isSafeInteger(id) || id <= 0) {
//       throw new BadRequestException(`${fieldLabel} must be a valid ID`);
//     }

//     return id;
//   }

//   /**
//    * Tags are stored as a JSON array of names on cms_blog. Accept arrays from
//    * JSON requests and JSON/comma-separated strings from multipart FormData.
//    */
//   private parseTags(value: unknown): string[] {
//     if (value === undefined || value === null || value === '') return [];

//     let values: unknown[];

//     if (Array.isArray(value)) {
//       values = value;
//     } else if (typeof value === 'string') {
//       const trimmed = value.trim();
//       if (!trimmed) return [];

//       try {
//         const parsed: unknown = JSON.parse(trimmed);
//         values = Array.isArray(parsed) ? parsed : [trimmed];
//       } catch {
//         values = trimmed.split(',');
//       }
//     } else {
//       values = [value];
//     }

//     const uniqueTags = new Map<string, string>();
//     for (const item of values) {
//       const tagName = String(item ?? '').trim();
//       if (!tagName) continue;

//       const key = tagName.toLocaleLowerCase();
//       if (!uniqueTags.has(key)) uniqueTags.set(key, tagName);
//     }

//     return Array.from(uniqueTags.values());
//   }

//   private async validateTaxonomyAssignments(
//     categoryId: number | null | undefined,
//     authorId: number | null | undefined,
//   ): Promise<void> {
//     const [category, author] = await Promise.all([
//       categoryId ? this.categoryRepository.findOneBy({ id: categoryId }) : Promise.resolve(null),
//       authorId ? this.authorRepository.findOneBy({ id: authorId }) : Promise.resolve(null),
//     ]);

//     if (categoryId && !category) {
//       throw new BadRequestException('The selected blog category does not exist');
//     }
//     if (authorId && !author) {
//       throw new BadRequestException('The selected blog author does not exist');
//     }
//   }

//   private toEnrichedBlog(
//     blog: CmsBlog,
//     category: BlogCategory | null,
//     author: BlogAuthor | null,
//   ) {
//     const formattedAuthor = author
//       ? {
//           ...author,
//           photo: this.formatUploadImage(author.photo),
//         }
//       : null;

//     return {
//       ...this.formatBlog(blog),
//       category,
//       category_name: category?.name || null,
//       category_slug: category?.slug || null,
//       author: formattedAuthor,
//       tags: Array.isArray(blog.tags) ? blog.tags : [],
//     };
//   }

//   private async enrichBlog(blog: CmsBlog | null) {
//     if (!blog) return null;

//     const [category, author] = await Promise.all([
//       blog.category_id
//         ? this.categoryRepository.findOneBy({ id: blog.category_id })
//         : Promise.resolve(null),
//       blog.author_id
//         ? this.authorRepository.findOneBy({ id: blog.author_id })
//         : Promise.resolve(null),
//     ]);

//     return this.toEnrichedBlog(blog, category, author);
//   }

//   /** Batch-load taxonomy records to avoid one category/author query per row. */
//   private async enrichBlogs(blogs: CmsBlog[]) {
//     if (!blogs.length) return [];

//     const categoryIds = Array.from(
//       new Set(blogs.map((blog) => blog.category_id).filter((id): id is number => !!id)),
//     );
//     const authorIds = Array.from(
//       new Set(blogs.map((blog) => blog.author_id).filter((id): id is number => !!id)),
//     );

//     const [categories, authors] = await Promise.all([
//       categoryIds.length
//         ? this.categoryRepository.find({ where: { id: In(categoryIds) } })
//         : Promise.resolve([]),
//       authorIds.length
//         ? this.authorRepository.find({ where: { id: In(authorIds) } })
//         : Promise.resolve([]),
//     ]);

//     const categoriesById = new Map(categories.map((category) => [category.id, category]));
//     const authorsById = new Map(authors.map((author) => [author.id, author]));

//     return blogs.map((blog) =>
//       this.toEnrichedBlog(
//         blog,
//         blog.category_id ? categoriesById.get(blog.category_id) || null : null,
//         blog.author_id ? authorsById.get(blog.author_id) || null : null,
//       ),
//     );
//   }

//   /**
//    * Plain-text excerpt (about 160 characters) for listing cards.
//    * Strips every HTML tag/heading, decodes common entities and cuts at a word
//    * boundary so the listing never carries the post body.
//    */
//   private buildExcerpt(html: unknown, maxLength = 160): string {
//     const text = String(html ?? '')
//       .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
//       .replace(/<!--[\s\S]*?-->/g, ' ')
//       .replace(/<[^>]*>/g, ' ')
//       .replace(/&nbsp;/gi, ' ')
//       .replace(/&amp;/gi, '&')
//       .replace(/&lt;/gi, '<')
//       .replace(/&gt;/gi, '>')
//       .replace(/&quot;/gi, '"')
//       .replace(/&#39;|&apos;/gi, "'")
//       .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
//       .replace(/&#x([0-9a-f]+);/gi, (_m, n) => String.fromCharCode(parseInt(n, 16)))
//       .replace(/\s+/g, ' ')
//       .trim();
//     if (text.length <= maxLength) return text;
//     const cut = text.slice(0, maxLength);
//     const lastSpace = cut.lastIndexOf(' ');
//     return `${(lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}\u2026`;
//   }

//   /**
//    * Public listing shape (/blog and /blog/category/:slug): the full article
//    * body is replaced by a short plain-text `excerpt`. Everything else
//    * (title, image, slug via seo_content, category, author, dates) is unchanged.
//    */
//   private toListingPost(post: any) {
//     const { description, ...rest } = post;
//     return { ...rest, excerpt: this.buildExcerpt(description) };
//   }

//   // --- REUSABLE BACKUP FUNCTION ---
//   private async createBackupVersion(blog: CmsBlog) {
//     const backup = this.cmsBlogVersionRepository.create({
//       blogId: blog.id,
//       title: blog.title || 'Untitled',
//       writer_name: blog.writer_name || '',
//       description: blog.description || '',
//       image: blog.image,
//       image_alt: blog.image_alt,
//       category_id: blog.category_id ?? null,
//       author_id: blog.author_id ?? null,
//       tags: Array.isArray(blog.tags) ? [...blog.tags] : [],
//       status: blog.status,
//       seo_content: blog.seo_content,
//       published_on: blog.published_on,
//     });

//     await this.cmsBlogVersionRepository.save(backup);

//     // Enforce the existing maximum of three backups per blog.
//     const versions = await this.cmsBlogVersionRepository.find({
//       where: { blogId: blog.id },
//       order: { savedAt: 'ASC' },
//     });

//     if (versions.length > 3) {
//       const versionsToDelete = versions.slice(0, versions.length - 3);
//       await this.cmsBlogVersionRepository.remove(versionsToDelete);
//     }
//   }

//   // --- SMART AUTO-SAVE LOGIC ---
//   async autoSave(autoSaveDto: any, image: string, user?: any) {
//     const { id, ...data } = autoSaveDto || {};
//     const blogId = id ? Number(id) : null;
//     let blog: CmsBlog | null = null;

//     if (blogId && Number.isSafeInteger(blogId) && blogId > 0) {
//       blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
//     }

//     if (!blog) {
//       // Keep the existing behavior: autosave creates a draft for a new blog.
//       const categoryId = this.parseOptionalId(data.category_id, 'Category');
//       const authorId = this.parseOptionalId(data.author_id, 'Author');
//       await this.validateTaxonomyAssignments(categoryId, authorId);

//       const seo_content = {
//         slug: '',
//         canonical_url: '',
//         meta_title: '',
//         meta_description: '',
//         meta_keywords: '',
//         custom_code: '',
//         meta_robots_index: 'index',
//         meta_robots_follow: 'follow',
//         include_in_sitemap: true,
//         sitemap_change_frequency: 'weekly',
//         sitemap_priority: '0.64',
//       };

//       const newDraft = this.cmsBlogRepository.create({
//         published_on: data.published_on || null,
//         image_alt: data.image_alt || null,
//         title: data.title || 'Untitled Draft',
//         description: data.description || '',
//         writer_name: data.writer_name || 'Admin',
//         status: CmsStatus.Draft,
//         image: image || null,
//         category_id: categoryId ?? null,
//         author_id: authorId ?? null,
//         tags: this.parseTags(data.tags),
//         seo_content,
//       });

//       const savedDraft = await this.cmsBlogRepository.save(newDraft);
//       return this.enrichBlog(savedDraft);
//     }

//     const categoryId = data.category_id !== undefined
//       ? this.parseOptionalId(data.category_id, 'Category')
//       : undefined;
//     const authorId = data.author_id !== undefined
//       ? this.parseOptionalId(data.author_id, 'Author')
//       : undefined;
//     await this.validateTaxonomyAssignments(categoryId, authorId);

//     // Preserve the existing five-minute autosave backup throttling.
//     const lastVersion = await this.cmsBlogVersionRepository.findOne({
//       where: { blogId: blog.id },
//       order: { savedAt: 'DESC' },
//     });

//     const FIVE_MINUTES = 5 * 60 * 1000;
//     const now = Date.now();
//     const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;

//     if (now - lastSavedAt > FIVE_MINUTES) {
//       await this.createBackupVersion(blog);
//     }

//     const updateData: Record<string, any> = {
//       title: data.title,
//       description: data.description,
//       writer_name: data.writer_name,
//       published_on: data.published_on,
//       image_alt: data.image_alt,
//     };

//     if (data.category_id !== undefined) updateData.category_id = categoryId;
//     if (data.author_id !== undefined) updateData.author_id = authorId;
//     if (data.tags !== undefined) updateData.tags = this.parseTags(data.tags);

//     Object.keys(updateData).forEach((key) => {
//       if (updateData[key] === undefined) delete updateData[key];
//     });

//     if (image) updateData.image = image;

//     await this.cmsBlogRepository.update(blog.id, updateData);
//     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
//     return this.enrichBlog(updatedBlog);
//   }

//   async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
//     if (image && !createCmsBlogDto?.image_alt?.trim()) {
//       throw new BadRequestException('Featured image alt text is required');
//     }

//     const categoryId = this.parseOptionalId(createCmsBlogDto.category_id, 'Category');
//     const authorId = this.parseOptionalId(createCmsBlogDto.author_id, 'Author');
//     await this.validateTaxonomyAssignments(categoryId, authorId);

//     const seo_content = {
//       slug: '',
//       canonical_url: '',
//       meta_title: '',
//       meta_description: '',
//       meta_keywords: '',
//       custom_code: '',
//       meta_robots_index: 'index',
//       meta_robots_follow: 'follow',
//       include_in_sitemap: true,
//       sitemap_change_frequency: 'weekly',
//       sitemap_priority: '0.64',
//     };

//     const newBlog = this.cmsBlogRepository.create({
//       ...createCmsBlogDto,
//       category_id: categoryId ?? null,
//       author_id: authorId ?? null,
//       tags: this.parseTags(createCmsBlogDto.tags),
//       status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
//       image: image || null,
//       image_alt: createCmsBlogDto?.image_alt?.trim() || null,
//       seo_content,
//     });

//     const savedBlog = await this.cmsBlogRepository.save(newBlog);
//     return this.enrichBlog(savedBlog);
//   }

//   async findAll() {
//     const blogs = await this.cmsBlogRepository.find({
//       where: { status: CmsStatus.Published },
//       order: { id: 'DESC' },
//     });
//     return this.enrichBlogs(blogs);
//   }

//   async findAllForCms() {
//     const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
//     return this.enrichBlogs(blogs);
//   }

//   async findAllRouteList() {
//     const blogs = await this.cmsBlogRepository.find({
//       where: { status: CmsStatus.Published },
//       order: { id: 'DESC' },
//       select: ['id', 'title', 'seo_content', 'status'],
//     });

//     return blogs
//       .filter((blog) => blog.seo_content && blog.seo_content.slug)
//       .map((blog) => ({
//         source: `/${blog.seo_content.slug}`,
//         destination: `/blog-detail?id=${blog.id}`,
//       }));
//   }

//   async findOne(id: number) {
//     const blog = await this.cmsBlogRepository.findOne({
//       where: { id, status: CmsStatus.Published },
//     });
//     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
//     return this.enrichBlog(blog);
//   }

//   async findOneBySlug(slug: string) {
//     const blog = await this.cmsBlogRepository
//       .createQueryBuilder('blog')
//       .where("blog.seo_content ->> '$.slug' = :slug", { slug })
//       .andWhere('blog.status = :status', { status: CmsStatus.Published })
//       .getOne();

//     if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
//     return this.enrichBlog(blog);
//   }

//   async update(
//     id: number,
//     updateCmsBlogDto: UpdateCmsBlogDto,
//     image: string,
//     user?: any,
//   ) {
//     const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
//     if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

//     const categoryId = updateCmsBlogDto.category_id !== undefined
//       ? this.parseOptionalId(updateCmsBlogDto.category_id, 'Category')
//       : undefined;
//     const authorId = updateCmsBlogDto.author_id !== undefined
//       ? this.parseOptionalId(updateCmsBlogDto.author_id, 'Author')
//       : undefined;

//     await this.validateTaxonomyAssignments(categoryId, authorId);

//     // Manual Updates ALWAYS trigger a strict backup history.
//     await this.createBackupVersion(existingBlog);

//     const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

//     if ((image || existingBlog.image) && !resolvedImageAlt) {
//       throw new BadRequestException('Featured image alt text is required');
//     }

//     const updateData: Record<string, any> = { ...updateCmsBlogDto };
//     // Remove these raw multipart values; add back normalized values below.
//     delete updateData.category_id;
//     delete updateData.author_id;
//     delete updateData.tags;
//     updateData.image_alt = resolvedImageAlt;
//     updateData.status = resolvePublishStatus(
//       updateCmsBlogDto?.status ?? existingBlog.status,
//       user,
//     );

//     if (updateCmsBlogDto.category_id !== undefined) updateData.category_id = categoryId;
//     if (updateCmsBlogDto.author_id !== undefined) updateData.author_id = authorId;
//     if (updateCmsBlogDto.tags !== undefined) updateData.tags = this.parseTags(updateCmsBlogDto.tags);
//     if (image) updateData.image = image;

//     await this.cmsBlogRepository.update(id, updateData);
//     const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
//     return this.enrichBlog(updatedBlog);
//   }

//   /** Bulk operations retain blog version history and validate category IDs. */
//   async bulkAction(body: any, user?: any) {
//     const ids = Array.isArray(body?.ids) ? Array.from(new Set(body.ids.map((value: any) => Number(value)))) : [];
//     if (
//     !ids.length ||
//     ids.length > 500 ||
//     ids.some(
//         (id: unknown) =>
//             typeof id !== 'number' ||
//             !Number.isSafeInteger(id) ||
//             id <= 0
//     )
// ) {
//     throw new BadRequestException('Select between 1 and 500 valid blogs.');
// }
//     const action = String(body?.action || '').trim().toLowerCase();
//     if (String(user?.role || '').toLowerCase() === Role.SEO.toLowerCase() && action !== 'seo') {
//       throw new ForbiddenException('SEO users can only apply bulk SEO updates to blogs.');
//     }
//     const blogs = await this.cmsBlogRepository.find({ where: { id: In(ids) } });
//     if (blogs.length !== ids.length) throw new NotFoundException('One or more selected blogs no longer exist. Refresh and try again.');

//     if (action === 'publish' || action === 'unpublish') {
//       if (!canPublishCmsContent(user)) throw new ForbiddenException('You do not have permission to publish or unpublish blogs.');
//       for (const blog of blogs) { await this.createBackupVersion(blog); blog.status = action === 'publish' ? CmsStatus.Published : CmsStatus.Draft; }
//       await this.cmsBlogRepository.save(blogs);
//       return { message: `${blogs.length} blog(s) ${action === 'publish' ? 'published' : 'unpublished'}.`, affected: blogs.length };
//     }
//     if (action === 'trash') {
//       ensureCmsDeletePermission(user);
//       await this.cmsBlogRepository.update({ id: In(ids) }, { deleted_by: user?.username ?? null });
//       await this.cmsBlogRepository.softDelete({ id: In(ids) });
//       return { message: `${blogs.length} blog(s) moved to Trash.`, affected: blogs.length };
//     }
//     if (action === 'category') {
//       const categoryId = this.parseOptionalId(body?.category_id, 'Category');
//       if (!categoryId) throw new BadRequestException('Select a category.');
//       await this.validateTaxonomyAssignments(categoryId, undefined);
//       for (const blog of blogs) { await this.createBackupVersion(blog); blog.category_id = categoryId; }
//       await this.cmsBlogRepository.save(blogs);
//       return { message: `Category updated for ${blogs.length} blog(s).`, affected: blogs.length };
//     }
//     if (action === 'seo') {
//       const input = body?.seo && typeof body.seo === 'object' ? body.seo : {};
//       const fields: Record<string, any> = {};
//       for (const key of ['meta_title','meta_description','keywords','meta_robots','og_title','og_description','og_image','sitemap_change_frequency']) if (typeof input[key] === 'string' && input[key].trim() !== '') fields[key] = input[key].trim();
//       if (input.include_in_sitemap === true || input.include_in_sitemap === false) fields.include_in_sitemap = input.include_in_sitemap;
//       if (input.sitemap_priority !== undefined && input.sitemap_priority !== '') {
//         const priority = Number(input.sitemap_priority);
//         if (!Number.isFinite(priority) || priority < 0 || priority > 1) throw new BadRequestException('Sitemap priority must be between 0 and 1.');
//         fields.sitemap_priority = priority.toFixed(1);
//       }
//       if (!Object.keys(fields).length) throw new BadRequestException('Enter at least one SEO field to update.');
//       if (fields.meta_title?.length > 65) throw new BadRequestException('Meta title must be 65 characters or less.');
//       if (fields.meta_description?.length > 160) throw new BadRequestException('Meta description must be 160 characters or less.');
//       if (fields.og_title?.length > 65) throw new BadRequestException('OG title must be 65 characters or less.');
//       if (fields.og_description?.length > 200) throw new BadRequestException('OG description must be 200 characters or less.');
//       const seoRepo = this.cmsBlogRepository.manager.getRepository(SeoTag);
//       for (const blog of blogs) {
//         const legacy = { ...(blog.seo_content || {}) };
//         if (fields.meta_title !== undefined) legacy.meta_title = fields.meta_title;
//         if (fields.meta_description !== undefined) legacy.meta_description = fields.meta_description;
//         if (fields.keywords !== undefined) legacy.meta_keywords = fields.keywords;
//         if (fields.og_title !== undefined) legacy.og_title = fields.og_title;
//         if (fields.og_description !== undefined) legacy.og_description = fields.og_description;
//         if (fields.og_image !== undefined) legacy.og_image = fields.og_image;
//         if (fields.include_in_sitemap !== undefined) legacy.include_in_sitemap = fields.include_in_sitemap;
//         if (fields.sitemap_change_frequency !== undefined) legacy.sitemap_change_frequency = fields.sitemap_change_frequency;
//         if (fields.sitemap_priority !== undefined) legacy.sitemap_priority = fields.sitemap_priority;
//         if (fields.meta_robots !== undefined) {
//           const [indexRule='index', followRule='follow'] = fields.meta_robots.split(',').map((v: string) => v.trim().toLowerCase());
//           legacy.meta_robots_index = indexRule; legacy.meta_robots_follow = followRule;
//         }
//         const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published ? CmsStatus.Pending : blog.status;
//         blog.seo_content = legacy; blog.status = nextStatus;
//         await this.cmsBlogRepository.save(blog);
//         const slug = String(legacy.slug || '').trim().replace(/^\/+|\/+$/g, '');
//         if (!slug) continue;
//         const routePath = `/blog/${slug}`;
//         const candidates = [routePath, `/${slug}`, slug, `https://hcinterior.in${routePath}`];
//         const tags = await seoRepo.find({ where: candidates.map((page_name) => ({ page_name })) });
//         const tagFields: Record<string, any> = {};
//         for (const key of ['meta_title','meta_description','keywords','meta_robots','og_title','og_description','og_image','include_in_sitemap','sitemap_change_frequency','sitemap_priority']) if (fields[key] !== undefined) tagFields[key] = fields[key];
//         if (!canPublishCmsContent(user)) tagFields.status = 'inactive';
//         if (tags.length) { tags.forEach((tag) => Object.assign(tag, tagFields)); await seoRepo.save(tags); }
//         else await seoRepo.save(seoRepo.create({ page_name: routePath, ...tagFields, status: canPublishCmsContent(user) ? 'active' : 'inactive' }));
//       }
//       return { message: `SEO fields updated for ${blogs.length} blog(s).`, affected: blogs.length };
//     }
//     throw new BadRequestException('Unsupported bulk action for blogs.');
//   }

//   async updateSeoContent(id: number, seo_content: any, user?: any) {
//     const blog = await this.cmsBlogRepository.findOneBy({ id });
//     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

//     // Keep the existing duplicate-URL guard for blog SEO slugs.
//     const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
//     const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
//     if (nextSlug && nextSlug !== currentSlug) {
//       await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
//     }

//     const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
//       ? CmsStatus.Pending
//       : blog.status;

//     await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
//     return {
//       message: `SEO content for blog with id ${id} has been updated`,
//       status: nextStatus,
//     };
//   }

//   async remove(id: number, user?: any) {
//     const blog = await this.cmsBlogRepository.findOneBy({ id });
//     if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

//     await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
//     await this.cmsBlogRepository.softDelete(id);
//     return { message: `Blog with id ${id} has been moved to Trash` };
//   }

//   // ---------------------------------------------------------------------
//   // /blog listing pages (CMS-controlled pagination)
//   // ---------------------------------------------------------------------

//   /** Admin: every configured listing page, lowest page number first. */
//   async getListingConfig() {
//     const pages = await this.listingPageRepository.find({ order: { page_number: 'ASC' } });
//     return pages.map((p) => ({
//       page_number: p.page_number,
//       show_all: !!p.show_all,
//       post_ids: Array.isArray(p.post_ids) ? p.post_ids : [],
//     }));
//   }

//   /** Admin: replace the whole listing configuration in one go. */
//   async saveListingConfig(input: any) {
//     const rows = Array.isArray(input?.pages) ? input.pages : null;
//     if (!rows) throw new BadRequestException('pages must be an array');
//     if (rows.length > 100) throw new BadRequestException('A maximum of 100 pages is allowed');

//     const seen = new Set<number>();
//     const clean: Array<{ page_number: number; show_all: boolean; post_ids: number[] }> = [];
//     for (const row of rows) {
//       const pageNumber = Number(row?.page_number);
//       if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 9999) {
//         throw new BadRequestException('Page number must be a whole number between 1 and 9999');
//       }
//       if (seen.has(pageNumber)) {
//         throw new BadRequestException(`Page ${pageNumber} is added more than once`);
//       }
//       seen.add(pageNumber);

//       const showAll = row?.show_all === true || row?.show_all === 'true' || row?.show_all === 1;
//       const ids = Array.from(
//         new Set(
//           (Array.isArray(row?.post_ids) ? row.post_ids : [])
//             .map((id: any) => Number(id))
//             .filter((id: number) => Number.isInteger(id) && id > 0),
//         ),
//       ) as number[];
//       if (!showAll && ids.length === 0) {
//         throw new BadRequestException(`Page ${pageNumber}: select at least one blog or choose "Show all blogs"`);
//       }
//       clean.push({ page_number: pageNumber, show_all: showAll, post_ids: showAll ? [] : ids });
//     }

//     // A blog can be assigned to only one page.
//     const owner = new Map<number, number>();
//     for (const row of clean) {
//       for (const id of row.post_ids) {
//         if (owner.has(id) && owner.get(id) !== row.page_number) {
//           throw new BadRequestException(`Blog #${id} is selected on both page ${owner.get(id)} and page ${row.page_number}`);
//         }
//         owner.set(id, row.page_number);
//       }
//     }

//     await this.listingPageRepository.manager.transaction(async (manager) => {
//       const repo = manager.getRepository(BlogListingPage);
//       await repo.createQueryBuilder().delete().execute();
//       if (clean.length) await repo.insert(clean);
//     });
//     return this.getListingConfig();
//   }

//   /**
//    * Public: posts for /blog?page=N.
//    * Only page numbers added in the CMS exist. Anything else (99, 100, "abc",
//    * "1.5", "-1", "01") throws 404 so pagination can never run unbounded.
//    * When no page has been configured yet, page 1 lists every published blog
//    * so the site keeps working until the admin sets pages up.
//    */
//   async findListingPage(rawPage: unknown) {
//     const text = String(rawPage ?? '1').trim();
//     if (!/^[1-9]\d{0,3}$/.test(text)) throw new NotFoundException('Blog page not found');
//     const pageNumber = Number(text);

//     let config = await this.listingPageRepository.find({ order: { page_number: 'ASC' } });
//     if (!config.length) {
//       config = [Object.assign(new BlogListingPage(), { page_number: 1, show_all: true, post_ids: [] })];
//     }
//     const current = config.find((p) => p.page_number === pageNumber);
//     if (!current) throw new NotFoundException('Blog page not found');

//     const published = await this.cmsBlogRepository.find({
//       where: { status: CmsStatus.Published },
//       order: { published_on: 'DESC', id: 'DESC' },
//     });

//     let pageBlogs: CmsBlog[];
//     if (current.show_all) {
//       pageBlogs = published;
//     } else {
//       const byId = new Map(published.map((b) => [b.id, b]));
//       pageBlogs = (current.post_ids || [])
//         .map((id) => byId.get(Number(id)))
//         .filter((b): b is CmsBlog => !!b);
//     }

//     // Tabs show every category that has a published post, not only this page's.
//     const usedCategoryIds = Array.from(
//       new Set(published.map((b) => b.category_id).filter((id): id is number => !!id)),
//     );
//     const categories = usedCategoryIds.length
//       ? await this.categoryRepository.find({
//           where: { id: In(usedCategoryIds) },
//           order: { sort_order: 'ASC', name: 'ASC' },
//         })
//       : [];

//     return {
//       page: pageNumber,
//       pages: config.map((p) => p.page_number),
//       posts: (await this.enrichBlogs(pageBlogs)).map((post) => this.toListingPost(post)),
//       categories,
//     };
//   }

//   /** Paginated published posts for a category landing page. */
//   async findCategoryPosts(
//     slug: string,
//     page: number | string = 1,
//     limit: number | string = 9,
//   ) {
//     const category = await this.categoryRepository.findOneBy({ slug });
//     if (!category) throw new NotFoundException('Blog category not found');

//     const requestedPage = Math.floor(Number(page));
//     const requestedLimit = Math.floor(Number(limit));
//     const safePage = Number.isFinite(requestedPage) && requestedPage > 0
//       ? requestedPage
//       : 1;
//     const safeLimit = Number.isFinite(requestedLimit) && requestedLimit > 0
//       ? Math.min(requestedLimit, 30)
//       : 9;

//     const [blogs, total] = await this.cmsBlogRepository.findAndCount({
//       where: {
//         category_id: category.id,
//         status: CmsStatus.Published,
//       },
//       order: { published_on: 'DESC', id: 'DESC' },
//       skip: (safePage - 1) * safeLimit,
//       take: safeLimit,
//     });

//     return {
//       category,
//       posts: (await this.enrichBlogs(blogs)).map((post) => this.toListingPost(post)),
//       page: safePage,
//       limit: safeLimit,
//       total,
//       totalPages: Math.ceil(total / safeLimit),
//     };
//   }

//   async getVersions(blogId: number) {
//     return this.cmsBlogVersionRepository.find({
//       where: { blogId },
//       order: { savedAt: 'DESC' },
//     });
//   }

//   async restoreVersion(blogId: number, versionId: number, user?: any) {
//     const version = await this.cmsBlogVersionRepository.findOne({
//       where: { id: versionId, blogId },
//     });

//     if (!version) throw new NotFoundException(`Version ${versionId} not found`);

//     const restoreData: UpdateCmsBlogDto = {
//       title: version.title,
//       description: version.description,
//       writer_name: version.writer_name,
//       image_alt: version.image_alt,
//       category_id: version.category_id ?? null,
//       author_id: version.author_id ?? null,
//       tags: Array.isArray(version.tags) ? version.tags : [],
//       status: version.status,
//       published_on: version.published_on,
//     };

//     return this.update(blogId, restoreData, version.image, user);
//   }
// }




import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CmsBlog } from './entities/cms_blog.entity';
import { CmsBlogVersion } from './entities/cms_blog_version.entity';
import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';
import { BlogListingPage } from './entities/blog-listing-page.entity';
import { SeoTag } from '../seo_tag/entities/seo_tag.entity';
import { Role } from '../auth/enums/role.enum';
import { CmsStatus } from '../auth/enums/cms-status.enum';
import {
  canPublishCmsContent,
  ensureCmsDeletePermission,
  resolvePublishStatus,
} from '../auth/utils/cms-access.util';
import {
  assertUrlAvailable,
  normalizeSlug,
} from '../url-check/url-check.util';

@Injectable()
export class CmsBlogService {
  constructor(
    @InjectRepository(CmsBlog)
    private readonly cmsBlogRepository: Repository<CmsBlog>,
    @InjectRepository(CmsBlogVersion)
    private readonly cmsBlogVersionRepository: Repository<CmsBlogVersion>,
    @InjectRepository(BlogCategory)
    private readonly categoryRepository: Repository<BlogCategory>,
    @InjectRepository(BlogAuthor)
    private readonly authorRepository: Repository<BlogAuthor>,
    @InjectRepository(BlogListingPage)
    private readonly listingPageRepository: Repository<BlogListingPage>,
  ) {}

  /**
   * Convert an uploaded filename into the same public URL format used by the
   * existing blog image API. Full URLs and root-relative paths are preserved.
   */
  private formatUploadImage(filePath: string | null | undefined): string | null {
    if (!filePath) return null;

    const path = String(filePath).trim();
    if (!path) return null;
    if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('/')) {
      return path;
    }

    const baseUrl = (process.env.BASE_URL || 'http://localhost:9999').replace(/\/+$/, '');
    const relativePath = path.startsWith('uploads/')
      ? path
      : `uploads/blog/${path}`;

    return `${baseUrl}/${relativePath}`;
  }

  private formatBlog(blog: CmsBlog | null) {
    if (!blog) return null;

    return {
      ...blog,
      image: this.formatUploadImage(blog.image),
    };
  }

  /**
   * Normalize the optional IDs received from JSON or multipart FormData.
   * An omitted value is kept as undefined (do not change it on an update),
   * while null/blank means that the assignment should be cleared.
   */
  private parseOptionalId(value: unknown, fieldLabel: string): number | null | undefined {
    if (value === undefined) return undefined;
    if (value === null || (typeof value === 'string' && value.trim() === '')) {
      return null;
    }

    const id = Number(value);
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new BadRequestException(`${fieldLabel} must be a valid ID`);
    }

    return id;
  }

  /**
   * Tags are stored as a JSON array of names on cms_blog. Accept arrays from
   * JSON requests and JSON/comma-separated strings from multipart FormData.
   */
  private parseTags(value: unknown): string[] {
    if (value === undefined || value === null || value === '') return [];

    let values: unknown[];

    if (Array.isArray(value)) {
      values = value;
    } else if (typeof value === 'string') {
      const trimmed = value.trim();
      if (!trimmed) return [];

      try {
        const parsed: unknown = JSON.parse(trimmed);
        values = Array.isArray(parsed) ? parsed : [trimmed];
      } catch {
        values = trimmed.split(',');
      }
    } else {
      values = [value];
    }

    const uniqueTags = new Map<string, string>();
    for (const item of values) {
      const tagName = String(item ?? '').trim();
      if (!tagName) continue;

      const key = tagName.toLocaleLowerCase();
      if (!uniqueTags.has(key)) uniqueTags.set(key, tagName);
    }

    return Array.from(uniqueTags.values());
  }

  private async validateTaxonomyAssignments(
    categoryId: number | null | undefined,
    authorId: number | null | undefined,
  ): Promise<void> {
    const [category, author] = await Promise.all([
      categoryId ? this.categoryRepository.findOneBy({ id: categoryId }) : Promise.resolve(null),
      authorId ? this.authorRepository.findOneBy({ id: authorId }) : Promise.resolve(null),
    ]);

    if (categoryId && !category) {
      throw new BadRequestException('The selected blog category does not exist');
    }
    if (authorId && !author) {
      throw new BadRequestException('The selected blog author does not exist');
    }
  }

  private toEnrichedBlog(
    blog: CmsBlog,
    category: BlogCategory | null,
    author: BlogAuthor | null,
  ) {
    const formattedAuthor = author
      ? {
          ...author,
          photo: this.formatUploadImage(author.photo),
        }
      : null;

    return {
      ...this.formatBlog(blog),
      category,
      category_name: category?.name || null,
      category_slug: category?.slug || null,
      author: formattedAuthor,
      tags: Array.isArray(blog.tags) ? blog.tags : [],
    };
  }

  private async enrichBlog(blog: CmsBlog | null) {
    if (!blog) return null;

    const [category, author] = await Promise.all([
      blog.category_id
        ? this.categoryRepository.findOneBy({ id: blog.category_id })
        : Promise.resolve(null),
      blog.author_id
        ? this.authorRepository.findOneBy({ id: blog.author_id })
        : Promise.resolve(null),
    ]);

    return this.toEnrichedBlog(blog, category, author);
  }

  /** Batch-load taxonomy records to avoid one category/author query per row. */
  private async enrichBlogs(blogs: CmsBlog[]) {
    if (!blogs.length) return [];

    const categoryIds = Array.from(
      new Set(blogs.map((blog) => blog.category_id).filter((id): id is number => !!id)),
    );
    const authorIds = Array.from(
      new Set(blogs.map((blog) => blog.author_id).filter((id): id is number => !!id)),
    );

    const [categories, authors] = await Promise.all([
      categoryIds.length
        ? this.categoryRepository.find({ where: { id: In(categoryIds) } })
        : Promise.resolve([]),
      authorIds.length
        ? this.authorRepository.find({ where: { id: In(authorIds) } })
        : Promise.resolve([]),
    ]);

    const categoriesById = new Map(categories.map((category) => [category.id, category]));
    const authorsById = new Map(authors.map((author) => [author.id, author]));

    return blogs.map((blog) =>
      this.toEnrichedBlog(
        blog,
        blog.category_id ? categoriesById.get(blog.category_id) || null : null,
        blog.author_id ? authorsById.get(blog.author_id) || null : null,
      ),
    );
  }

  /**
   * Plain-text excerpt (about 160 characters) for listing cards.
   * Strips every HTML tag/heading, decodes common entities and cuts at a word
   * boundary so the listing never carries the post body.
   */
  private buildExcerpt(html: unknown, maxLength = 160): string {
    const text = String(html ?? '')
      .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
      .replace(/&#x([0-9a-f]+);/gi, (_m, n) => String.fromCharCode(parseInt(n, 16)))
      .replace(/\s+/g, ' ')
      .trim();
    if (text.length <= maxLength) return text;
    const cut = text.slice(0, maxLength);
    const lastSpace = cut.lastIndexOf(' ');
    return `${(lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}\u2026`;
  }

  /**
   * Public listing shape (/blog and /blog/category/:slug): the full article
   * body is replaced by a short plain-text `excerpt`. Everything else
   * (title, image, slug via seo_content, category, author, dates) is unchanged.
   */
  private toListingPost(post: any) {
    const { description, ...rest } = post;
    return { ...rest, excerpt: this.buildExcerpt(description) };
  }

  // --- REUSABLE BACKUP FUNCTION ---
  private async createBackupVersion(blog: CmsBlog) {
    const backup = this.cmsBlogVersionRepository.create({
      blogId: blog.id,
      title: blog.title || 'Untitled',
      writer_name: blog.writer_name || '',
      description: blog.description || '',
      image: blog.image,
      image_alt: blog.image_alt,
      category_id: blog.category_id ?? null,
      author_id: blog.author_id ?? null,
      tags: Array.isArray(blog.tags) ? [...blog.tags] : [],
      status: blog.status,
      seo_content: blog.seo_content,
      published_on: blog.published_on,
    });

    await this.cmsBlogVersionRepository.save(backup);

    // Enforce the existing maximum of three backups per blog.
    const versions = await this.cmsBlogVersionRepository.find({
      where: { blogId: blog.id },
      order: { savedAt: 'ASC' },
    });

    if (versions.length > 3) {
      const versionsToDelete = versions.slice(0, versions.length - 3);
      await this.cmsBlogVersionRepository.remove(versionsToDelete);
    }
  }

  // --- SMART AUTO-SAVE LOGIC ---
  async autoSave(autoSaveDto: any, image: string, user?: any) {
    const { id, ...data } = autoSaveDto || {};
    const blogId = id ? Number(id) : null;
    let blog: CmsBlog | null = null;

    if (blogId && Number.isSafeInteger(blogId) && blogId > 0) {
      blog = await this.cmsBlogRepository.findOneBy({ id: blogId });
    }

    if (!blog) {
      // Keep the existing behavior: autosave creates a draft for a new blog.
      const categoryId = this.parseOptionalId(data.category_id, 'Category');
      const authorId = this.parseOptionalId(data.author_id, 'Author');
      await this.validateTaxonomyAssignments(categoryId, authorId);

      const seo_content = {
        slug: '',
        canonical_url: '',
        meta_title: '',
        meta_description: '',
        meta_keywords: '',
        custom_code: '',
        meta_robots_index: 'index',
        meta_robots_follow: 'follow',
        include_in_sitemap: true,
        sitemap_change_frequency: 'weekly',
        sitemap_priority: '0.64',
      };

      const newDraft = this.cmsBlogRepository.create({
        published_on: data.published_on || null,
        image_alt: data.image_alt || null,
        title: data.title || 'Untitled Draft',
        description: data.description || '',
        writer_name: data.writer_name || 'Admin',
        status: CmsStatus.Draft,
        image: image || null,
        category_id: categoryId ?? null,
        author_id: authorId ?? null,
        tags: this.parseTags(data.tags),
        seo_content,
      });

      const savedDraft = await this.cmsBlogRepository.save(newDraft);
      return this.enrichBlog(savedDraft);
    }

    const categoryId = data.category_id !== undefined
      ? this.parseOptionalId(data.category_id, 'Category')
      : undefined;
    const authorId = data.author_id !== undefined
      ? this.parseOptionalId(data.author_id, 'Author')
      : undefined;
    await this.validateTaxonomyAssignments(categoryId, authorId);

    // Preserve the existing five-minute autosave backup throttling.
    const lastVersion = await this.cmsBlogVersionRepository.findOne({
      where: { blogId: blog.id },
      order: { savedAt: 'DESC' },
    });

    const FIVE_MINUTES = 5 * 60 * 1000;
    const now = Date.now();
    const lastSavedAt = lastVersion ? new Date(lastVersion.savedAt).getTime() : 0;

    if (now - lastSavedAt > FIVE_MINUTES) {
      await this.createBackupVersion(blog);
    }

    const updateData: Record<string, any> = {
      title: data.title,
      description: data.description,
      writer_name: data.writer_name,
      published_on: data.published_on,
      image_alt: data.image_alt,
    };

    if (data.category_id !== undefined) updateData.category_id = categoryId;
    if (data.author_id !== undefined) updateData.author_id = authorId;
    if (data.tags !== undefined) updateData.tags = this.parseTags(data.tags);

    Object.keys(updateData).forEach((key) => {
      if (updateData[key] === undefined) delete updateData[key];
    });

    if (image) updateData.image = image;

    await this.cmsBlogRepository.update(blog.id, updateData);
    const updatedBlog = await this.cmsBlogRepository.findOneBy({ id: blog.id });
    return this.enrichBlog(updatedBlog);
  }

  async create(createCmsBlogDto: CreateCmsBlogDto, image: string, user?: any) {
    if (image && !createCmsBlogDto?.image_alt?.trim()) {
      throw new BadRequestException('Featured image alt text is required');
    }

    const categoryId = this.parseOptionalId(createCmsBlogDto.category_id, 'Category');
    const authorId = this.parseOptionalId(createCmsBlogDto.author_id, 'Author');
    await this.validateTaxonomyAssignments(categoryId, authorId);

    const seo_content = {
      slug: '',
      canonical_url: '',
      meta_title: '',
      meta_description: '',
      meta_keywords: '',
      custom_code: '',
      meta_robots_index: 'index',
      meta_robots_follow: 'follow',
      include_in_sitemap: true,
      sitemap_change_frequency: 'weekly',
      sitemap_priority: '0.64',
    };

    const newBlog = this.cmsBlogRepository.create({
      ...createCmsBlogDto,
      category_id: categoryId ?? null,
      author_id: authorId ?? null,
      tags: this.parseTags(createCmsBlogDto.tags),
      status: resolvePublishStatus(createCmsBlogDto.status || CmsStatus.Draft, user),
      image: image || null,
      image_alt: createCmsBlogDto?.image_alt?.trim() || null,
      seo_content,
    });

    const savedBlog = await this.cmsBlogRepository.save(newBlog);
    return this.enrichBlog(savedBlog);
  }

  private blogSeoPageNames(slug: string): string[] {
    return [`/blog/${slug}`, `/${slug}`, slug, `https://hcinterior.in/blog/${slug}`];
  }

  /** First free "<slug>-copy", "<slug>-copy-2", ... (trashed blogs and redirects count as taken). */
  private async buildCopySlug(source: CmsBlog): Promise<string> {
    const slugify = (v: string) =>
      v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const base = (
      normalizeSlug((source.seo_content as any)?.slug, 'blog') ||
      slugify(source.title || '') ||
      `blog-${source.id}`
    )
      .replace(/-copy(-\d+)?$/, '')
      .slice(0, 200);

    for (let n = 1; n <= 100; n += 1) {
      const slug = n === 1 ? `${base}-copy` : `${base}-copy-${n}`;
      try {
        await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', slug);
        return slug;
      } catch (error) {
        if (n === 100) throw error;
      }
    }
    return `${base}-copy-${Date.now()}`;
  }

  /** Copy a blog as a new Draft with its own URL. Images are shared, not re-uploaded. */
  async duplicate(id: number, user?: any) {
    if (String(user?.role || '').toLowerCase() === Role.SEO.toLowerCase()) {
      throw new ForbiddenException('SEO users cannot duplicate blogs.');
    }
    const source = await this.cmsBlogRepository.findOneBy({ id });
    if (!source) throw new NotFoundException(`Blog with id ${id} not found`);

    const oldSlug = normalizeSlug((source.seo_content as any)?.slug, 'blog');
    const slug = await this.buildCopySlug(source);
    // Point any URL inside the schema / custom code at the copy instead of the original.
    const moveUrls = (value: any) => {
      if (!value || !oldSlug) return value;
      const escaped = oldSlug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = new RegExp(`/blog/${escaped}(?![a-z0-9-])`, 'gi');
      const isText = typeof value === 'string';
      const text = (isText ? value : JSON.stringify(value)).replace(pattern, `/blog/${slug}`);
      return isText ? text : JSON.parse(text);
    };

    const seoRepo = this.cmsBlogRepository.manager.getRepository(SeoTag);
    const sourceTags = oldSlug
      ? await seoRepo.find({ where: this.blogSeoPageNames(oldSlug).map((page_name) => ({ page_name })) })
      : [];
    const sourceTag = sourceTags.sort(
      (a, b) =>
        Number(b.status === 'active') - Number(a.status === 'active') ||
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    )[0];

    const seo_content: any = {
      ...((source.seo_content as any) || {}),
      slug,
      canonical_url: '',
    };
    seo_content.custom_code = moveUrls(seo_content.custom_code || '');
    delete seo_content.activate_seo_on_publish;
    // The copied SEO record stays inactive while the blog is a draft.
    if (sourceTag?.status === 'active') seo_content.activate_seo_on_publish = true;

    const copy = await this.cmsBlogRepository.save(
      this.cmsBlogRepository.create({
        title: `${(source.title || 'Untitled').slice(0, 248)} (Copy)`,
        description: source.description || '',
        writer_name: source.writer_name || 'Admin',
        image: source.image,
        image_alt: source.image_alt,
        category_id: source.category_id ?? null,
        author_id: source.author_id ?? null,
        tags: Array.isArray(source.tags) ? [...source.tags] : [],
        status: CmsStatus.Draft,
        seo_content,
      }),
    );

    if (sourceTag) {
      const { id: _id, created_at, updated_at, deleted_at, ...fields } = sourceTag;
      const page_name = `/blog/${slug}`;
      const target = (await seoRepo.findOneBy({ page_name })) || seoRepo.create();
      Object.assign(target, fields, {
        page_name,
        canonical_url: '',
        custom_schema: moveUrls(fields.custom_schema),
        status: 'inactive',
      });
      await seoRepo.save(target);
    }

    return this.enrichBlog(copy);
  }

  /** Switch on the SEO record copied by duplicate() once the copy is published. */
  private async activateCopiedSeo(blog: CmsBlog | null) {
    const seo: any = blog?.seo_content;
    if (!blog || blog.status !== CmsStatus.Published || !seo?.activate_seo_on_publish) return;

    const slug = normalizeSlug(seo.slug, 'blog');
    if (slug) {
      await this.cmsBlogRepository.manager
        .getRepository(SeoTag)
        .update({ page_name: `/blog/${slug}` }, { status: 'active' });
    }
    const { activate_seo_on_publish, ...seo_content } = seo;
    blog.seo_content = seo_content;
    await this.cmsBlogRepository.update(blog.id, { seo_content });
  }

  async findAll() {
    const blogs = await this.cmsBlogRepository.find({
      where: { status: CmsStatus.Published },
      order: { id: 'DESC' },
    });
    return this.enrichBlogs(blogs);
  }

  async findAllForCms() {
    const blogs = await this.cmsBlogRepository.find({ order: { id: 'DESC' } });
    return this.enrichBlogs(blogs);
  }

  async findAllRouteList() {
    const blogs = await this.cmsBlogRepository.find({
      where: { status: CmsStatus.Published },
      order: { id: 'DESC' },
      select: ['id', 'title', 'seo_content', 'status'],
    });

    return blogs
      .filter((blog) => blog.seo_content && blog.seo_content.slug)
      .map((blog) => ({
        source: `/${blog.seo_content.slug}`,
        destination: `/blog-detail?id=${blog.id}`,
      }));
  }

  async findOne(id: number) {
    const blog = await this.cmsBlogRepository.findOne({
      where: { id, status: CmsStatus.Published },
    });
    if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
    return this.enrichBlog(blog);
  }

  async findOneBySlug(slug: string) {
    const blog = await this.cmsBlogRepository
      .createQueryBuilder('blog')
      .where("blog.seo_content ->> '$.slug' = :slug", { slug })
      .andWhere('blog.status = :status', { status: CmsStatus.Published })
      .getOne();

    if (!blog) throw new NotFoundException(`Blog with slug ${slug} not found`);
    return this.enrichBlog(blog);
  }

  async update(
    id: number,
    updateCmsBlogDto: UpdateCmsBlogDto,
    image: string,
    user?: any,
  ) {
    const existingBlog = await this.cmsBlogRepository.findOneBy({ id });
    if (!existingBlog) throw new NotFoundException(`Blog with id ${id} not found`);

    const categoryId = updateCmsBlogDto.category_id !== undefined
      ? this.parseOptionalId(updateCmsBlogDto.category_id, 'Category')
      : undefined;
    const authorId = updateCmsBlogDto.author_id !== undefined
      ? this.parseOptionalId(updateCmsBlogDto.author_id, 'Author')
      : undefined;

    await this.validateTaxonomyAssignments(categoryId, authorId);

    // Manual Updates ALWAYS trigger a strict backup history.
    await this.createBackupVersion(existingBlog);

    const resolvedImageAlt = updateCmsBlogDto?.image_alt?.trim() || existingBlog.image_alt;

    if ((image || existingBlog.image) && !resolvedImageAlt) {
      throw new BadRequestException('Featured image alt text is required');
    }

    const updateData: Record<string, any> = { ...updateCmsBlogDto };
    // Remove these raw multipart values; add back normalized values below.
    delete updateData.category_id;
    delete updateData.author_id;
    delete updateData.tags;
    updateData.image_alt = resolvedImageAlt;
    updateData.status = resolvePublishStatus(
      updateCmsBlogDto?.status ?? existingBlog.status,
      user,
    );

    if (updateCmsBlogDto.category_id !== undefined) updateData.category_id = categoryId;
    if (updateCmsBlogDto.author_id !== undefined) updateData.author_id = authorId;
    if (updateCmsBlogDto.tags !== undefined) updateData.tags = this.parseTags(updateCmsBlogDto.tags);
    if (image) updateData.image = image;

    await this.cmsBlogRepository.update(id, updateData);
    const updatedBlog = await this.cmsBlogRepository.findOneBy({ id });
    await this.activateCopiedSeo(updatedBlog);
    return this.enrichBlog(updatedBlog);
  }

  /** Bulk operations retain blog version history and validate category IDs. */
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
    throw new BadRequestException('Select between 1 and 500 valid blogs.');
}
    const action = String(body?.action || '').trim().toLowerCase();
    if (String(user?.role || '').toLowerCase() === Role.SEO.toLowerCase() && action !== 'seo') {
      throw new ForbiddenException('SEO users can only apply bulk SEO updates to blogs.');
    }
    const blogs = await this.cmsBlogRepository.find({ where: { id: In(ids) } });
    if (blogs.length !== ids.length) throw new NotFoundException('One or more selected blogs no longer exist. Refresh and try again.');

    if (action === 'publish' || action === 'unpublish') {
      if (!canPublishCmsContent(user)) throw new ForbiddenException('You do not have permission to publish or unpublish blogs.');
      for (const blog of blogs) { await this.createBackupVersion(blog); blog.status = action === 'publish' ? CmsStatus.Published : CmsStatus.Draft; }
      await this.cmsBlogRepository.save(blogs);
      for (const blog of blogs) await this.activateCopiedSeo(blog);
      return { message: `${blogs.length} blog(s) ${action === 'publish' ? 'published' : 'unpublished'}.`, affected: blogs.length };
    }
    if (action === 'trash') {
      ensureCmsDeletePermission(user);
      await this.cmsBlogRepository.update({ id: In(ids) }, { deleted_by: user?.username ?? null });
      await this.cmsBlogRepository.softDelete({ id: In(ids) });
      return { message: `${blogs.length} blog(s) moved to Trash.`, affected: blogs.length };
    }
    if (action === 'category') {
      const categoryId = this.parseOptionalId(body?.category_id, 'Category');
      if (!categoryId) throw new BadRequestException('Select a category.');
      await this.validateTaxonomyAssignments(categoryId, undefined);
      for (const blog of blogs) { await this.createBackupVersion(blog); blog.category_id = categoryId; }
      await this.cmsBlogRepository.save(blogs);
      return { message: `Category updated for ${blogs.length} blog(s).`, affected: blogs.length };
    }
    if (action === 'seo') {
      const input = body?.seo && typeof body.seo === 'object' ? body.seo : {};
      const fields: Record<string, any> = {};
      for (const key of ['meta_title','meta_description','keywords','meta_robots','og_title','og_description','og_image','sitemap_change_frequency']) if (typeof input[key] === 'string' && input[key].trim() !== '') fields[key] = input[key].trim();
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
      const seoRepo = this.cmsBlogRepository.manager.getRepository(SeoTag);
      for (const blog of blogs) {
        const legacy = { ...(blog.seo_content || {}) };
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
        const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published ? CmsStatus.Pending : blog.status;
        blog.seo_content = legacy; blog.status = nextStatus;
        await this.cmsBlogRepository.save(blog);
        const slug = String(legacy.slug || '').trim().replace(/^\/+|\/+$/g, '');
        if (!slug) continue;
        const routePath = `/blog/${slug}`;
        const candidates = [routePath, `/${slug}`, slug, `https://hcinterior.in${routePath}`];
        const tags = await seoRepo.find({ where: candidates.map((page_name) => ({ page_name })) });
        const tagFields: Record<string, any> = {};
        for (const key of ['meta_title','meta_description','keywords','meta_robots','og_title','og_description','og_image','include_in_sitemap','sitemap_change_frequency','sitemap_priority']) if (fields[key] !== undefined) tagFields[key] = fields[key];
        if (!canPublishCmsContent(user)) tagFields.status = 'inactive';
        if (tags.length) { tags.forEach((tag) => Object.assign(tag, tagFields)); await seoRepo.save(tags); }
        else await seoRepo.save(seoRepo.create({ page_name: routePath, ...tagFields, status: canPublishCmsContent(user) ? 'active' : 'inactive' }));
      }
      return { message: `SEO fields updated for ${blogs.length} blog(s).`, affected: blogs.length };
    }
    throw new BadRequestException('Unsupported bulk action for blogs.');
  }

  async updateSeoContent(id: number, seo_content: any, user?: any) {
    const blog = await this.cmsBlogRepository.findOneBy({ id });
    if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

    // Keep the existing duplicate-URL guard for blog SEO slugs.
    const nextSlug = normalizeSlug(seo_content?.slug, 'blog');
    const currentSlug = normalizeSlug((blog.seo_content as any)?.slug, 'blog');
    if (nextSlug && nextSlug !== currentSlug) {
      await assertUrlAvailable(this.cmsBlogRepository.manager, 'blog', nextSlug, id);
    }

    const nextStatus = !canPublishCmsContent(user) && blog.status === CmsStatus.Published
      ? CmsStatus.Pending
      : blog.status;

    // Changing the slug of a duplicated draft must not lose its pending SEO activation.
    if ((blog.seo_content as any)?.activate_seo_on_publish) {
      seo_content = { ...seo_content, activate_seo_on_publish: true };
    }

    await this.cmsBlogRepository.update(id, { seo_content, status: nextStatus });
    return {
      message: `SEO content for blog with id ${id} has been updated`,
      status: nextStatus,
    };
  }

  async remove(id: number, user?: any) {
    const blog = await this.cmsBlogRepository.findOneBy({ id });
    if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

    await this.cmsBlogRepository.update(id, { deleted_by: user?.username ?? null });
    await this.cmsBlogRepository.softDelete(id);
    return { message: `Blog with id ${id} has been moved to Trash` };
  }

  // ---------------------------------------------------------------------
  // /blog listing pages (CMS-controlled pagination)
  // ---------------------------------------------------------------------

  /** Newest first: publish date, or the date it was added when no publish date is set. */
  private newestFirst(a: CmsBlog, b: CmsBlog): number {
    const time = (blog: CmsBlog) => new Date(blog.published_on || blog.created_at).getTime() || 0;
    return time(b) - time(a) || b.id - a.id;
  }

  private async findPublishedNewestFirst(where: Record<string, any> = {}) {
    const blogs = await this.cmsBlogRepository.find({
      where: { ...where, status: CmsStatus.Published },
    });
    return blogs.sort((a, b) => this.newestFirst(a, b));
  }

  /**
   * Adds newly published blogs to the first page (pages must be sorted by page_number).
   * A blog the admin unticked and saved is "known", so it is not added again.
   */
  private autoSelectNewBlogs(pages: BlogListingPage[], published: CmsBlog[]) {
    const first = pages[0];
    if (!first || first.show_all) return;

    const known = new Set(pages.flatMap((p) => (p.known_ids || []).map(Number)));
    const hasHistory = pages.some((p) => Array.isArray(p.known_ids));
    const assigned = new Set(pages.flatMap((p) => (p.post_ids || []).map(Number)));
    const isNew = (blog: CmsBlog) =>
      hasHistory
        ? !known.has(blog.id)
        : // Config saved before this feature: "new" = added after that save.
          new Date(blog.created_at).getTime() > new Date(first.created_at).getTime();

    const added = published.filter((b) => !assigned.has(b.id) && isNew(b)).map((b) => b.id);
    if (added.length) first.post_ids = [...added, ...(first.post_ids || [])];
  }

  /** Admin: every configured listing page, lowest page number first. */
  async getListingConfig() {
    const pages = await this.listingPageRepository.find({ order: { page_number: 'ASC' } });
    this.autoSelectNewBlogs(pages, await this.findPublishedNewestFirst());
    return pages.map((p) => ({
      page_number: p.page_number,
      show_all: !!p.show_all,
      post_ids: Array.isArray(p.post_ids) ? p.post_ids : [],
    }));
  }

  /** Admin: replace the whole listing configuration in one go. */
  async saveListingConfig(input: any) {
    const rows = Array.isArray(input?.pages) ? input.pages : null;
    if (!rows) throw new BadRequestException('pages must be an array');
    if (rows.length > 100) throw new BadRequestException('A maximum of 100 pages is allowed');

    const seen = new Set<number>();
    const clean: Array<{ page_number: number; show_all: boolean; post_ids: number[] }> = [];
    for (const row of rows) {
      const pageNumber = Number(row?.page_number);
      if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 9999) {
        throw new BadRequestException('Page number must be a whole number between 1 and 9999');
      }
      if (seen.has(pageNumber)) {
        throw new BadRequestException(`Page ${pageNumber} is added more than once`);
      }
      seen.add(pageNumber);

      const showAll = row?.show_all === true || row?.show_all === 'true' || row?.show_all === 1;
      const ids = Array.from(
        new Set(
          (Array.isArray(row?.post_ids) ? row.post_ids : [])
            .map((id: any) => Number(id))
            .filter((id: number) => Number.isInteger(id) && id > 0),
        ),
      ) as number[];
      if (!showAll && ids.length === 0) {
        throw new BadRequestException(`Page ${pageNumber}: select at least one blog or choose "Show all blogs"`);
      }
      clean.push({ page_number: pageNumber, show_all: showAll, post_ids: showAll ? [] : ids });
    }

    // "Show all" (first page) / "Show rest" (later pages) can be used only once.
    if (clean.filter((row) => row.show_all).length > 1) {
      throw new BadRequestException('Only one page can use "Show all / rest blogs"');
    }
    const first = [...clean].sort((a, b) => a.page_number - b.page_number)[0];
    if (first?.show_all && clean.length > 1) {
      throw new BadRequestException(
        `Page ${first.page_number} already shows all blogs. Untick it or remove the other pages`,
      );
    }

    // A blog can be assigned to only one page.
    const owner = new Map<number, number>();
    for (const row of clean) {
      for (const id of row.post_ids) {
        if (owner.has(id) && owner.get(id) !== row.page_number) {
          throw new BadRequestException(`Blog #${id} is selected on both page ${owner.get(id)} and page ${row.page_number}`);
        }
        owner.set(id, row.page_number);
      }
    }

    // Remember which blogs the admin has seen, so unticked ones are not auto-selected again.
    const offered: unknown[] = Array.isArray(input?.known_ids)
      ? input.known_ids
      : (await this.findPublishedNewestFirst()).map((b) => b.id);
    const previous = await this.listingPageRepository.find();
    const knownIds = Array.from(
      new Set(
        [...previous.flatMap((p) => p.known_ids || []), ...offered]
          .map(Number)
          .filter((id) => Number.isInteger(id) && id > 0),
      ),
    );

    await this.listingPageRepository.manager.transaction(async (manager) => {
      const repo = manager.getRepository(BlogListingPage);
      await repo.createQueryBuilder().delete().execute();
      if (clean.length) await repo.insert(clean.map((row) => ({ ...row, known_ids: knownIds })));
    });
    return this.getListingConfig();
  }

  /**
   * Public: posts for /blog?page=N.
   * Only page numbers added in the CMS exist. Anything else (99, 100, "abc",
   * "1.5", "-1", "01") throws 404 so pagination can never run unbounded.
   * When no page has been configured yet, page 1 lists every published blog
   * so the site keeps working until the admin sets pages up.
   */
  async findListingPage(rawPage: unknown) {
    const text = String(rawPage ?? '1').trim();
    if (!/^[1-9]\d{0,3}$/.test(text)) throw new NotFoundException('Blog page not found');
    const pageNumber = Number(text);

    let config = await this.listingPageRepository.find({ order: { page_number: 'ASC' } });
    if (!config.length) {
      config = [Object.assign(new BlogListingPage(), { page_number: 1, show_all: true, post_ids: [] })];
    }
    const current = config.find((p) => p.page_number === pageNumber);
    if (!current) throw new NotFoundException('Blog page not found');

    const published = await this.findPublishedNewestFirst();
    this.autoSelectNewBlogs(config, published);

    let pageBlogs: CmsBlog[];
    if (current.show_all) {
      if (current === config[0]) {
        pageBlogs = published;
      } else {
        // "Rest": everything not already shown on another page.
        const taken = new Set(
          config.filter((p) => !p.show_all).flatMap((p) => (p.post_ids || []).map(Number)),
        );
        pageBlogs = config[0].show_all ? [] : published.filter((b) => !taken.has(b.id));
      }
    } else {
      // Keep the newest-first order, not the order the boxes were ticked in.
      const selected = new Set((current.post_ids || []).map(Number));
      pageBlogs = published.filter((b) => selected.has(b.id));
    }

    // Tabs show every category that has a published post, not only this page's.
    const usedCategoryIds = Array.from(
      new Set(published.map((b) => b.category_id).filter((id): id is number => !!id)),
    );
    const categories = usedCategoryIds.length
      ? await this.categoryRepository.find({
          where: { id: In(usedCategoryIds) },
          order: { sort_order: 'ASC', name: 'ASC' },
        })
      : [];

    return {
      page: pageNumber,
      pages: config.map((p) => p.page_number),
      posts: (await this.enrichBlogs(pageBlogs)).map((post) => this.toListingPost(post)),
      categories,
    };
  }

  /** Paginated published posts for a category landing page. */
  async findCategoryPosts(
    slug: string,
    page: number | string = 1,
    limit: number | string = 9,
  ) {
    const category = await this.categoryRepository.findOneBy({ slug });
    if (!category) throw new NotFoundException('Blog category not found');

    const requestedPage = Math.floor(Number(page));
    const requestedLimit = Math.floor(Number(limit));
    const safePage = Number.isFinite(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
    const safeLimit = Number.isFinite(requestedLimit) && requestedLimit > 0
      ? Math.min(requestedLimit, 30)
      : 9;

    const all = await this.findPublishedNewestFirst({ category_id: category.id });
    const total = all.length;
    const blogs = all.slice((safePage - 1) * safeLimit, safePage * safeLimit);

    return {
      category,
      posts: (await this.enrichBlogs(blogs)).map((post) => this.toListingPost(post)),
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
    };
  }

  async getVersions(blogId: number) {
    return this.cmsBlogVersionRepository.find({
      where: { blogId },
      order: { savedAt: 'DESC' },
    });
  }

  async restoreVersion(blogId: number, versionId: number, user?: any) {
    const version = await this.cmsBlogVersionRepository.findOne({
      where: { id: versionId, blogId },
    });

    if (!version) throw new NotFoundException(`Version ${versionId} not found`);

    const restoreData: UpdateCmsBlogDto = {
      title: version.title,
      description: version.description,
      writer_name: version.writer_name,
      image_alt: version.image_alt,
      category_id: version.category_id ?? null,
      author_id: version.author_id ?? null,
      tags: Array.isArray(version.tags) ? version.tags : [],
      status: version.status,
      published_on: version.published_on,
    };

    return this.update(blogId, restoreData, version.image, user);
  }
}
