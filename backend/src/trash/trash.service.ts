// // import {
// //   BadRequestException,
// //   Injectable,
// //   Logger,
// //   NotFoundException,
// //   OnModuleDestroy,
// //   OnModuleInit,
// //   Optional,
// // } from '@nestjs/common';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { IsNull, LessThan, Not, Repository } from 'typeorm';
// // import { CmsPage } from '../cms-pages/entities/cms-page.entity';
// // import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
// // import { ActivityLogService } from '../activity-log/activity-log.service';

// // type TrashType = 'page' | 'blog';
// // const DAY_MS = 24 * 60 * 60 * 1000;

// // @Injectable()
// // export class TrashService implements OnModuleInit, OnModuleDestroy {
// //   private readonly logger = new Logger('Trash');
// //   private timer?: NodeJS.Timeout;
// //   private startTimer?: NodeJS.Timeout;

// //   /** Days an item stays in Trash before it is deleted for good. Set TRASH_RETENTION_DAYS in .env to change. */
// //   private get retentionDays() {
// //     return Number(process.env.TRASH_RETENTION_DAYS) > 0 ? Number(process.env.TRASH_RETENTION_DAYS) : 30;
// //   }

// //   constructor(
// //     @InjectRepository(CmsPage) private readonly pages: Repository<CmsPage>,
// //     @InjectRepository(CmsBlog) private readonly blogs: Repository<CmsBlog>,
// //     @Optional() private readonly activityLog?: ActivityLogService,
// //   ) {}

// //   // ---- optional auto-delete after 30 days (no extra npm package needed) ----
// //   onModuleInit() {
// //     if (String(process.env.TRASH_AUTO_PURGE).toLowerCase() === 'false') return;
// //     this.startTimer = setTimeout(() => this.purgeExpired().catch(() => undefined), 60 * 1000);
// //     this.timer = setInterval(() => this.purgeExpired().catch(() => undefined), 6 * 60 * 60 * 1000);
// //     this.startTimer.unref?.();
// //     this.timer.unref?.();
// //   }

// //   onModuleDestroy() {
// //     if (this.timer) clearInterval(this.timer);
// //     if (this.startTimer) clearTimeout(this.startTimer);
// //   }

// //   private repoFor(type: string): Repository<any> {
// //     if (type === 'page') return this.pages;
// //     if (type === 'blog') return this.blogs;
// //     throw new BadRequestException('Type must be "page" or "blog"');
// //   }

// //   private decorate(type: TrashType, item: any) {
// //     const deletedAt = new Date(item.deleted_at);
// //     const purgeOn = new Date(deletedAt.getTime() + this.retentionDays * DAY_MS);
// //     const baseUrl = process.env.BASE_URL || 'http://localhost:9999';
// //     const rawImage = type === 'blog' ? item.image : item.banner_image;
// //     const image = rawImage && !String(rawImage).startsWith('http') && type === 'blog'
// //       ? `${baseUrl}/uploads/blog/${rawImage}`
// //       : rawImage || null;
// //     return {
// //       type,
// //       id: item.id,
// //       title: item.title || '(Untitled)',
// //       status: item.status,
// //       writer_name: item.writer_name || null,
// //       slug: item.seo_content?.slug || null,
// //       image,
// //       deleted_at: item.deleted_at,
// //       deleted_by: item.deleted_by || null,
// //       purge_on: purgeOn,
// //       days_left: Math.max(0, Math.ceil((purgeOn.getTime() - Date.now()) / DAY_MS)),
// //     };
// //   }

// //   async list() {
// //     const [pages, blogs] = await Promise.all([
// //       this.pages.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
// //       this.blogs.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
// //     ]);
// //     const items = [
// //       ...pages.map((p) => this.decorate('page', p)),
// //       ...blogs.map((b) => this.decorate('blog', b)),
// //     ].sort((a, b) => new Date(b.deleted_at).getTime() - new Date(a.deleted_at).getTime());
// //     return { retention_days: this.retentionDays, total: items.length, items };
// //   }

// //   private async findTrashed(type: string, id: number) {
// //     const repo = this.repoFor(type);
// //     const item = await repo.findOne({ where: { id } as any, withDeleted: true });
// //     if (!item || !item.deleted_at) throw new NotFoundException('This item is not in the Trash');
// //     return { repo, item };
// //   }

// //   async restore(type: string, id: number) {
// //     const { repo, item } = await this.findTrashed(type, id);
// //     await repo.restore(id);
// //     await repo.update(id, { deleted_by: null } as any);
// //     // The URL (slug) stays reserved while an item is in Trash, so restoring can never clash with a new page.
// //     return { message: `"${item.title}" was restored`, id, type, title: item.title };
// //   }

// //   async deleteForever(type: string, id: number) {
// //     const { repo, item } = await this.findTrashed(type, id);
// //     await repo.delete(id); // blog versions are removed by the existing ON DELETE CASCADE
// //     return { message: `"${item.title}" was deleted permanently`, id, type, title: item.title };
// //   }

// //   async emptyTrash() {
// //     let removed = 0;
// //     for (const repo of [this.pages, this.blogs] as Repository<any>[]) {
// //       const rows = await repo.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any, select: ['id'] as any });
// //       if (rows.length) {
// //         await repo.delete(rows.map((r) => r.id));
// //         removed += rows.length;
// //       }
// //     }
// //     return { message: `Trash emptied (${removed} item${removed === 1 ? '' : 's'} deleted permanently)`, removed };
// //   }

// //   /** Deletes items that have been in Trash longer than the retention period. */
// //   async purgeExpired() {
// //     const cutoff = new Date(Date.now() - this.retentionDays * DAY_MS);
// //     for (const [type, repo] of [['page', this.pages], ['blog', this.blogs]] as [TrashType, Repository<any>][]) {
// //       const expired = await repo.find({ withDeleted: true, where: { deleted_at: LessThan(cutoff) } as any });
// //       for (const item of expired) {
// //         await repo.delete(item.id);
// //         this.logger.log(`Auto-deleted ${type} #${item.id} "${item.title}" (in Trash > ${this.retentionDays} days)`);
// //         await this.activityLog?.record({
// //           user_name: 'System',
// //           user_role: 'System',
// //           action: 'permanently_deleted',
// //           entity_type: type === 'blog' ? 'Blog' : 'Page',
// //           entity_id: item.id,
// //           entity_name: item.title,
// //           details: { note: `Auto-deleted after ${this.retentionDays} days in Trash` },
// //         });
// //       }
// //     }
// //   }
// // }




// import {
//   BadRequestException,
//   Injectable,
//   Logger,
//   NotFoundException,
//   OnModuleDestroy,
//   OnModuleInit,
//   Optional,
// } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { IsNull, LessThan, Not, Repository } from 'typeorm';
// import { CmsPage } from '../cms-pages/entities/cms-page.entity';
// import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
// import { MediaAsset } from '../cms_parent_child/entities/media-asset.entity';
// import { MediaLibraryDeleteService } from '../cms_parent_child/media-library-delete.service';
// import { invalidateMediaDraftCache } from '../common/middleware/media-draft.middleware';
// import { ActivityLogService } from '../activity-log/activity-log.service';

// type TrashType = 'page' | 'blog' | 'image';
// const DAY_MS = 24 * 60 * 60 * 1000;

// @Injectable()
// export class TrashService implements OnModuleInit, OnModuleDestroy {
//   private readonly logger = new Logger('Trash');
//   private timer?: NodeJS.Timeout;
//   private startTimer?: NodeJS.Timeout;

//   /** Days an item stays in Trash before it is deleted for good. Set TRASH_RETENTION_DAYS in .env to change. */
//   private get retentionDays() {
//     return Number(process.env.TRASH_RETENTION_DAYS) > 0 ? Number(process.env.TRASH_RETENTION_DAYS) : 30;
//   }

//   constructor(
//     @InjectRepository(CmsPage) private readonly pages: Repository<CmsPage>,
//     @InjectRepository(CmsBlog) private readonly blogs: Repository<CmsBlog>,
//     @InjectRepository(MediaAsset) private readonly media: Repository<MediaAsset>,
//     private readonly mediaDelete: MediaLibraryDeleteService,
//     @Optional() private readonly activityLog?: ActivityLogService,
//   ) {}

//   // ---- optional auto-delete after 30 days (no extra npm package needed) ----
//   onModuleInit() {
//     if (String(process.env.TRASH_AUTO_PURGE).toLowerCase() === 'false') return;
//     this.startTimer = setTimeout(() => this.purgeExpired().catch(() => undefined), 60 * 1000);
//     this.timer = setInterval(() => this.purgeExpired().catch(() => undefined), 6 * 60 * 60 * 1000);
//     this.startTimer.unref?.();
//     this.timer.unref?.();
//   }

//   onModuleDestroy() {
//     if (this.timer) clearInterval(this.timer);
//     if (this.startTimer) clearTimeout(this.startTimer);
//   }

//   private repoFor(type: string): Repository<any> {
//     if (type === 'page') return this.pages;
//     if (type === 'blog') return this.blogs;
//     throw new BadRequestException('Type must be "page" or "blog"');
//   }

//   private decorate(type: TrashType, item: any) {
//     if (type === 'image') {
//       const deletedAt = new Date(item.trashed_at);
//       const purgeOn = new Date(deletedAt.getTime() + this.retentionDays * DAY_MS);
//       const baseUrl = (process.env.BASE_URL || 'http://localhost:9999').replace(/\/+$/, '');
//       return { type: 'image', id: item.id, title: item.title || item.filename, status: item.draft_before_trash ? 'Draft' : 'Published',
//         deleted_by: item.trashed_by || null, deleted_at: item.trashed_at, purge_on: purgeOn,
//         days_left: Math.max(0, Math.ceil((purgeOn.getTime() - Date.now()) / DAY_MS)), filename: item.filename,
//         folder: item.folder, image: `${baseUrl}/uploads/${item.folder}/${item.filename}` };
//     }
//     const deletedAt = new Date(item.deleted_at);
//     const purgeOn = new Date(deletedAt.getTime() + this.retentionDays * DAY_MS);
//     const baseUrl = process.env.BASE_URL || 'http://localhost:9999';
//     const rawImage = type === 'blog' ? item.image : item.banner_image;
//     const image = rawImage && !String(rawImage).startsWith('http') && type === 'blog'
//       ? `${baseUrl}/uploads/blog/${rawImage}`
//       : rawImage || null;
//     return {
//       type,
//       id: item.id,
//       title: item.title || '(Untitled)',
//       status: item.status,
//       writer_name: item.writer_name || null,
//       slug: item.seo_content?.slug || null,
//       image,
//       deleted_at: item.deleted_at,
//       deleted_by: item.deleted_by || null,
//       purge_on: purgeOn,
//       days_left: Math.max(0, Math.ceil((purgeOn.getTime() - Date.now()) / DAY_MS)),
//     };
//   }

//   async list() {
//     const [pages, blogs, images] = await Promise.all([
//       this.pages.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
//       this.blogs.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
//       this.media.find({ where: { is_trashed: true, trashed_at: Not(IsNull()) } }),
//     ]);
//     const items = [...pages.map((p) => this.decorate('page', p)), ...blogs.map((b) => this.decorate('blog', b)), ...images.map((i) => this.decorate('image', i))]
//       .sort((a, b) => new Date(b.deleted_at).getTime() - new Date(a.deleted_at).getTime());
//     return { retention_days: this.retentionDays, total: items.length, items };
//   }

//   private async findTrashed(type: string, id: number) {
//     const repo = this.repoFor(type);
//     const item = await repo.findOne({ where: { id } as any, withDeleted: true });
//     if (!item || !item.deleted_at) throw new NotFoundException('This item is not in the Trash');
//     return { repo, item };
//   }

//   async restore(type: string, id: number) {
//     if (type === 'image') {
//       const image = await this.media.findOneBy({ id });
//       if (!image || !image.is_trashed) throw new NotFoundException('This image is not in the Trash');
//       image.is_trashed = false; image.is_draft = Boolean(image.draft_before_trash);
//       image.draft_before_trash = null; image.trashed_at = null; image.trashed_by = null;
//       await this.media.save(image); invalidateMediaDraftCache(image.folder, image.filename);
//       return { message: `"${image.title || image.filename}" was restored`, id, type, title: image.title || image.filename };
//     }
//     const { repo, item } = await this.findTrashed(type, id);
//     await repo.restore(id);
//     await repo.update(id, { deleted_by: null } as any);
//     // The URL (slug) stays reserved while an item is in Trash, so restoring can never clash with a new page.
//     return { message: `"${item.title}" was restored`, id, type, title: item.title };
//   }

//   async deleteForever(type: string, id: number) {
//     if (type === 'image') {
//       const image = await this.media.findOneBy({ id });
//       if (!image || !image.is_trashed) throw new NotFoundException('This image is not in the Trash');
//       try { await this.mediaDelete.deleteMedia(image.filename, image.folder); }
//       catch (error) { if (error instanceof NotFoundException) await this.media.delete({ id }); else throw error; }
//       invalidateMediaDraftCache(image.folder, image.filename);
//       return { message: `"${image.title || image.filename}" was deleted permanently`, id, type, title: image.title || image.filename };
//     }
//     const { repo, item } = await this.findTrashed(type, id);
//     await repo.delete(id); // blog versions are removed by the existing ON DELETE CASCADE
//     return { message: `"${item.title}" was deleted permanently`, id, type, title: item.title };
//   }

//   async emptyTrash() {
//     let removed = 0;
//     for (const repo of [this.pages, this.blogs] as Repository<any>[]) {
//       const rows = await repo.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any, select: ['id'] as any });
//       if (rows.length) { await repo.delete(rows.map((r) => r.id)); removed += rows.length; }
//     }
//     const images = await this.media.find({ where: { is_trashed: true, trashed_at: Not(IsNull()) } });
//     for (const image of images) {
//       try { await this.mediaDelete.deleteMedia(image.filename, image.folder); }
//       catch (error) { if (error instanceof NotFoundException) await this.media.delete({ id: image.id }); else throw error; }
//       invalidateMediaDraftCache(image.folder, image.filename); removed += 1;
//     }
//     return { message: `Trash emptied (${removed} item${removed === 1 ? '' : 's'} deleted permanently)`, removed };
//   }

//   /** Deletes items that have been in Trash longer than the retention period. */
//   async purgeExpired() {
//     const cutoff = new Date(Date.now() - this.retentionDays * DAY_MS);
//     for (const [type, repo] of [['page', this.pages], ['blog', this.blogs]] as [TrashType, Repository<any>][]) {
//       const expired = await repo.find({ withDeleted: true, where: { deleted_at: LessThan(cutoff) } as any });
//       for (const item of expired) {
//         await repo.delete(item.id);
//         this.logger.log(`Auto-deleted ${type} #${item.id} "${item.title}" (in Trash > ${this.retentionDays} days)`);
//         await this.activityLog?.record({
//           user_name: 'System',
//           user_role: 'System',
//           action: 'permanently_deleted',
//           entity_type: type === 'blog' ? 'Blog' : 'Page',
//           entity_id: item.id,
//           entity_name: item.title,
//           details: { note: `Auto-deleted after ${this.retentionDays} days in Trash` },
//         });
//       }
//     }
//     const expiredImages = await this.media.find({ where: { is_trashed: true, trashed_at: LessThan(cutoff) } });
//     for (const image of expiredImages) {
//       try { await this.mediaDelete.deleteMedia(image.filename, image.folder); }
//       catch (error) {
//         if (error instanceof NotFoundException) await this.media.delete({ id: image.id });
//         else { this.logger.error(`Could not purge trashed image ${image.folder}/${image.filename}`, error as any); continue; }
//       }
//       invalidateMediaDraftCache(image.folder, image.filename);
//       this.logger.log(`Auto-deleted image #${image.id} "${image.filename}" (in Trash > ${this.retentionDays} days)`);
//     }
//   }
// }



// import {
//   BadRequestException,
//   Injectable,
//   Logger,
//   NotFoundException,
//   OnModuleDestroy,
//   OnModuleInit,
//   Optional,
// } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { IsNull, LessThan, Not, Repository } from 'typeorm';
// import { CmsPage } from '../cms-pages/entities/cms-page.entity';
// import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
// import { ActivityLogService } from '../activity-log/activity-log.service';

// type TrashType = 'page' | 'blog';
// const DAY_MS = 24 * 60 * 60 * 1000;

// @Injectable()
// export class TrashService implements OnModuleInit, OnModuleDestroy {
//   private readonly logger = new Logger('Trash');
//   private timer?: NodeJS.Timeout;
//   private startTimer?: NodeJS.Timeout;

//   /** Days an item stays in Trash before it is deleted for good. Set TRASH_RETENTION_DAYS in .env to change. */
//   private get retentionDays() {
//     return Number(process.env.TRASH_RETENTION_DAYS) > 0 ? Number(process.env.TRASH_RETENTION_DAYS) : 30;
//   }

//   constructor(
//     @InjectRepository(CmsPage) private readonly pages: Repository<CmsPage>,
//     @InjectRepository(CmsBlog) private readonly blogs: Repository<CmsBlog>,
//     @Optional() private readonly activityLog?: ActivityLogService,
//   ) {}

//   // ---- optional auto-delete after 30 days (no extra npm package needed) ----
//   onModuleInit() {
//     if (String(process.env.TRASH_AUTO_PURGE).toLowerCase() === 'false') return;
//     this.startTimer = setTimeout(() => this.purgeExpired().catch(() => undefined), 60 * 1000);
//     this.timer = setInterval(() => this.purgeExpired().catch(() => undefined), 6 * 60 * 60 * 1000);
//     this.startTimer.unref?.();
//     this.timer.unref?.();
//   }

//   onModuleDestroy() {
//     if (this.timer) clearInterval(this.timer);
//     if (this.startTimer) clearTimeout(this.startTimer);
//   }

//   private repoFor(type: string): Repository<any> {
//     if (type === 'page') return this.pages;
//     if (type === 'blog') return this.blogs;
//     throw new BadRequestException('Type must be "page" or "blog"');
//   }

//   private decorate(type: TrashType, item: any) {
//     const deletedAt = new Date(item.deleted_at);
//     const purgeOn = new Date(deletedAt.getTime() + this.retentionDays * DAY_MS);
//     const baseUrl = process.env.BASE_URL || 'http://localhost:9999';
//     const rawImage = type === 'blog' ? item.image : item.banner_image;
//     const image = rawImage && !String(rawImage).startsWith('http') && type === 'blog'
//       ? `${baseUrl}/uploads/blog/${rawImage}`
//       : rawImage || null;
//     return {
//       type,
//       id: item.id,
//       title: item.title || '(Untitled)',
//       status: item.status,
//       writer_name: item.writer_name || null,
//       slug: item.seo_content?.slug || null,
//       image,
//       deleted_at: item.deleted_at,
//       deleted_by: item.deleted_by || null,
//       purge_on: purgeOn,
//       days_left: Math.max(0, Math.ceil((purgeOn.getTime() - Date.now()) / DAY_MS)),
//     };
//   }

//   async list() {
//     const [pages, blogs] = await Promise.all([
//       this.pages.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
//       this.blogs.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
//     ]);
//     const items = [
//       ...pages.map((p) => this.decorate('page', p)),
//       ...blogs.map((b) => this.decorate('blog', b)),
//     ].sort((a, b) => new Date(b.deleted_at).getTime() - new Date(a.deleted_at).getTime());
//     return { retention_days: this.retentionDays, total: items.length, items };
//   }

//   private async findTrashed(type: string, id: number) {
//     const repo = this.repoFor(type);
//     const item = await repo.findOne({ where: { id } as any, withDeleted: true });
//     if (!item || !item.deleted_at) throw new NotFoundException('This item is not in the Trash');
//     return { repo, item };
//   }

//   async restore(type: string, id: number) {
//     const { repo, item } = await this.findTrashed(type, id);
//     await repo.restore(id);
//     await repo.update(id, { deleted_by: null } as any);
//     // The URL (slug) stays reserved while an item is in Trash, so restoring can never clash with a new page.
//     return { message: `"${item.title}" was restored`, id, type, title: item.title };
//   }

//   async deleteForever(type: string, id: number) {
//     const { repo, item } = await this.findTrashed(type, id);
//     await repo.delete(id); // blog versions are removed by the existing ON DELETE CASCADE
//     return { message: `"${item.title}" was deleted permanently`, id, type, title: item.title };
//   }

//   async emptyTrash() {
//     let removed = 0;
//     for (const repo of [this.pages, this.blogs] as Repository<any>[]) {
//       const rows = await repo.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any, select: ['id'] as any });
//       if (rows.length) {
//         await repo.delete(rows.map((r) => r.id));
//         removed += rows.length;
//       }
//     }
//     return { message: `Trash emptied (${removed} item${removed === 1 ? '' : 's'} deleted permanently)`, removed };
//   }

//   /** Deletes items that have been in Trash longer than the retention period. */
//   async purgeExpired() {
//     const cutoff = new Date(Date.now() - this.retentionDays * DAY_MS);
//     for (const [type, repo] of [['page', this.pages], ['blog', this.blogs]] as [TrashType, Repository<any>][]) {
//       const expired = await repo.find({ withDeleted: true, where: { deleted_at: LessThan(cutoff) } as any });
//       for (const item of expired) {
//         await repo.delete(item.id);
//         this.logger.log(`Auto-deleted ${type} #${item.id} "${item.title}" (in Trash > ${this.retentionDays} days)`);
//         await this.activityLog?.record({
//           user_name: 'System',
//           user_role: 'System',
//           action: 'permanently_deleted',
//           entity_type: type === 'blog' ? 'Blog' : 'Page',
//           entity_id: item.id,
//           entity_name: item.title,
//           details: { note: `Auto-deleted after ${this.retentionDays} days in Trash` },
//         });
//       }
//     }
//   }
// }




import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleDestroy,
  OnModuleInit,
  Optional,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, LessThan, Not, Repository } from 'typeorm';
import { CmsPage } from '../cms-pages/entities/cms-page.entity';
import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
import { CmsCity } from '../cms_city/entities/cms_city.entity';
import { MediaAsset } from '../cms_parent_child/entities/media-asset.entity';
import { MediaLibraryDeleteService } from '../cms_parent_child/media-library-delete.service';
import { invalidateMediaDraftCache } from '../common/middleware/media-draft.middleware';
import { ActivityLogService } from '../activity-log/activity-log.service';

type TrashType = 'page' | 'blog' | 'city' | 'image';
const DAY_MS = 24 * 60 * 60 * 1000;

@Injectable()
export class TrashService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger('Trash');
  private timer?: NodeJS.Timeout;
  private startTimer?: NodeJS.Timeout;

  /** Days an item stays in Trash before it is deleted for good. Set TRASH_RETENTION_DAYS in .env to change. */
  private get retentionDays() {
    return Number(process.env.TRASH_RETENTION_DAYS) > 0 ? Number(process.env.TRASH_RETENTION_DAYS) : 30;
  }

  constructor(
    @InjectRepository(CmsPage) private readonly pages: Repository<CmsPage>,
    @InjectRepository(CmsBlog) private readonly blogs: Repository<CmsBlog>,
    @InjectRepository(MediaAsset) private readonly media: Repository<MediaAsset>,
    private readonly mediaDelete: MediaLibraryDeleteService,
    @InjectRepository(CmsCity) private readonly cities: Repository<CmsCity>,
    @Optional() private readonly activityLog?: ActivityLogService,
  ) {}

  // ---- optional auto-delete after 30 days (no extra npm package needed) ----
  onModuleInit() {
    if (String(process.env.TRASH_AUTO_PURGE).toLowerCase() === 'false') return;
    this.startTimer = setTimeout(() => this.purgeExpired().catch(() => undefined), 60 * 1000);
    this.timer = setInterval(() => this.purgeExpired().catch(() => undefined), 6 * 60 * 60 * 1000);
    this.startTimer.unref?.();
    this.timer.unref?.();
  }

  onModuleDestroy() {
    if (this.timer) clearInterval(this.timer);
    if (this.startTimer) clearTimeout(this.startTimer);
  }

  private repoFor(type: string): Repository<any> {
    if (type === 'page') return this.pages;
    if (type === 'blog') return this.blogs;
    if (type === 'city') return this.cities;
    throw new BadRequestException('Type must be "page", "blog" or "city"');
  }

  private decorate(type: TrashType, item: any) {
    if (type === 'image') {
      const deletedAt = new Date(item.trashed_at);
      const purgeOn = new Date(deletedAt.getTime() + this.retentionDays * DAY_MS);
      const baseUrl = (process.env.BASE_URL || 'http://localhost:9999').replace(/\/+$/, '');
      return { type: 'image', id: item.id, title: item.title || item.filename, status: item.draft_before_trash ? 'Draft' : 'Published',
        deleted_by: item.trashed_by || null, deleted_at: item.trashed_at, purge_on: purgeOn,
        days_left: Math.max(0, Math.ceil((purgeOn.getTime() - Date.now()) / DAY_MS)), filename: item.filename,
        folder: item.folder, image: `${baseUrl}/uploads/${item.folder}/${item.filename}` };
    }
    const deletedAt = new Date(item.deleted_at);
    const purgeOn = new Date(deletedAt.getTime() + this.retentionDays * DAY_MS);
    const baseUrl = process.env.BASE_URL || 'http://localhost:9999';
    const rawImage = type === 'blog' ? item.image : item.banner_image;
    const image = rawImage && !String(rawImage).startsWith('http') && (type === 'blog' || type === 'city')
      ? `${baseUrl}/uploads/${type}/${rawImage}`
      : rawImage || null;
    return {
      type,
      id: item.id,
      title: item.title || item.main_title || '(Untitled)',
      status: item.status,
      writer_name: item.writer_name || null,
      slug: type === 'city' ? `services-detail/${item.city_type}` : item.seo_content?.slug || null,
      image,
      deleted_at: item.deleted_at,
      deleted_by: item.deleted_by || null,
      purge_on: purgeOn,
      days_left: Math.max(0, Math.ceil((purgeOn.getTime() - Date.now()) / DAY_MS)),
    };
  }

  async list() {
    const [pages, blogs, cities, images] = await Promise.all([
      this.pages.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
      this.blogs.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
      this.cities.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any }),
      this.media.find({ where: { is_trashed: true, trashed_at: Not(IsNull()) } }),
    ]);
    const items = [...pages.map((p) => this.decorate('page', p)), ...blogs.map((b) => this.decorate('blog', b)), ...cities.map((c) => this.decorate('city', c)), ...images.map((i) => this.decorate('image', i))]
      .sort((a, b) => new Date(b.deleted_at).getTime() - new Date(a.deleted_at).getTime());
    return { retention_days: this.retentionDays, total: items.length, items };
  }

  private async findTrashed(type: string, id: number) {
    const repo = this.repoFor(type);
    const item = await repo.findOne({ where: { id } as any, withDeleted: true });
    if (!item || !item.deleted_at) throw new NotFoundException('This item is not in the Trash');
    return { repo, item };
  }

  async restore(type: string, id: number) {
    if (type === 'image') {
      const image = await this.media.findOneBy({ id });
      if (!image || !image.is_trashed) throw new NotFoundException('This image is not in the Trash');
      image.is_trashed = false; image.is_draft = Boolean(image.draft_before_trash);
      image.draft_before_trash = null; image.trashed_at = null; image.trashed_by = null;
      await this.media.save(image); invalidateMediaDraftCache(image.folder, image.filename);
      return { message: `"${image.title || image.filename}" was restored`, id, type, title: image.title || image.filename };
    }
    const { repo, item } = await this.findTrashed(type, id);
    await repo.restore(id);
    await repo.update(id, { deleted_by: null } as any);
    // The URL (slug) stays reserved while an item is in Trash, so restoring can never clash with a new page.
    const title = (item as any).title || (item as any).main_title;
    return { message: `"${title}" was restored`, id, type, title };
  }

  async deleteForever(type: string, id: number) {
    if (type === 'image') {
      const image = await this.media.findOneBy({ id });
      if (!image || !image.is_trashed) throw new NotFoundException('This image is not in the Trash');
      try { await this.mediaDelete.deleteMedia(image.filename, image.folder); }
      catch (error) { if (error instanceof NotFoundException) await this.media.delete({ id }); else throw error; }
      invalidateMediaDraftCache(image.folder, image.filename);
      return { message: `"${image.title || image.filename}" was deleted permanently`, id, type, title: image.title || image.filename };
    }
    const { repo, item } = await this.findTrashed(type, id);
    await repo.delete(id); // blog versions are removed by the existing ON DELETE CASCADE
    const title = (item as any).title || (item as any).main_title;
    return { message: `"${title}" was deleted permanently`, id, type, title };
  }

  async emptyTrash() {
    let removed = 0;
    for (const repo of [this.pages, this.blogs, this.cities] as Repository<any>[]) {
      const rows = await repo.find({ withDeleted: true, where: { deleted_at: Not(IsNull()) } as any, select: ['id'] as any });
      if (rows.length) { await repo.delete(rows.map((r) => r.id)); removed += rows.length; }
    }
    const images = await this.media.find({ where: { is_trashed: true, trashed_at: Not(IsNull()) } });
    for (const image of images) {
      try { await this.mediaDelete.deleteMedia(image.filename, image.folder); }
      catch (error) { if (error instanceof NotFoundException) await this.media.delete({ id: image.id }); else throw error; }
      invalidateMediaDraftCache(image.folder, image.filename); removed += 1;
    }
    return { message: `Trash emptied (${removed} item${removed === 1 ? '' : 's'} deleted permanently)`, removed };
  }

  /** Deletes items that have been in Trash longer than the retention period. */
  async purgeExpired() {
    const cutoff = new Date(Date.now() - this.retentionDays * DAY_MS);
    for (const [type, repo] of [['page', this.pages], ['blog', this.blogs], ['city', this.cities]] as [TrashType, Repository<any>][]) {
      const expired = await repo.find({ withDeleted: true, where: { deleted_at: LessThan(cutoff) } as any });
      for (const item of expired) {
        await repo.delete(item.id);
        this.logger.log(`Auto-deleted ${type} #${item.id} "${item.title || item.main_title}" (in Trash > ${this.retentionDays} days)`);
        await this.activityLog?.record({
          user_name: 'System',
          user_role: 'System',
          action: 'permanently_deleted',
          entity_type: type === 'blog' ? 'Blog' : type === 'city' ? 'City' : 'Page',
          entity_id: item.id,
          entity_name: item.title || item.main_title,
          details: { note: `Auto-deleted after ${this.retentionDays} days in Trash` },
        });
      }
    }
    const expiredImages = await this.media.find({ where: { is_trashed: true, trashed_at: LessThan(cutoff) } });
    for (const image of expiredImages) {
      try { await this.mediaDelete.deleteMedia(image.filename, image.folder); }
      catch (error) {
        if (error instanceof NotFoundException) await this.media.delete({ id: image.id });
        else { this.logger.error(`Could not purge trashed image ${image.folder}/${image.filename}`, error as any); continue; }
      }
      invalidateMediaDraftCache(image.folder, image.filename);
      this.logger.log(`Auto-deleted image #${image.id} "${image.filename}" (in Trash > ${this.retentionDays} days)`);
    }
  }
}