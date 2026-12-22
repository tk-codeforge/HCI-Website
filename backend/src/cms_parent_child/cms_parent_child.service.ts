// // import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// // import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { CmsParentChild, PageType } from './entities/cms_parent_child.entity';
// // import { Repository } from 'typeorm';
// // import { MediaAsset } from './entities/media-asset.entity';
// // import { basename, extname } from 'path';
// // import * as fs from 'fs';
// // import * as path from 'path';

// // import { getUploadsRoot } from '../common/utils/uploads-path';
// // import { invalidateMediaDraftCache } from '../common/middleware/media-draft.middleware';

// // @Injectable()
// // export class CmsParentChildService {
// //   private readonly mediaFolder = 'parent-child';

// //   private readonly uploadFolders = [
// //     'parent-child',
// //     'portfolio-projects',
// //     'cms-content',
// //     'blog',
// //     'experience-center',
// //     'design-gallery',
// //     'city',
// //     'about',
// //     'product',
// //     'job-application',
// //     'experience-center-assets',
// //   ];

// //   constructor(
// //     @InjectRepository(CmsParentChild)
// //     private readonly cmsParentChildRepository: Repository<CmsParentChild>,
// //     @InjectRepository(MediaAsset)
// //     private readonly mediaAssetRepository: Repository<MediaAsset>,
// //   ) {}

// //   // private getUploadDir(folder = this.mediaFolder) {
// //   //   // This resolves to backend/uploads in both src and compiled dist layouts,
// //   //   // matching AppModule and main.ts static-file serving configuration.
// //   //   return path.resolve(__dirname, '..', '..', 'uploads', folder);
// //   // }

// //     private getUploadDir(folder = this.mediaFolder) {
// //     return path.resolve(getUploadsRoot(), folder);
// //   }

// //   private migrateLegacyUploads(folder = this.mediaFolder) {
// //     const canonicalDir = this.getUploadDir(folder);
// //     const legacyDirs = [
// //       path.resolve(process.cwd(), 'uploads', folder),
// //       path.resolve(process.cwd(), 'backend', 'uploads', folder),
// //       path.resolve(process.cwd(), '..', 'uploads', folder),
// //       path.resolve(__dirname, '..', '..', 'uploads', folder), // old dist/uploads location
// //     ];

// //     for (const legacyDir of new Set(legacyDirs)) {
// //       if (legacyDir === canonicalDir || !fs.existsSync(legacyDir)) {
// //         continue;
// //       }

// //       try {
// //         const entries = fs.readdirSync(legacyDir, { withFileTypes: true });
// //         const files = entries.filter(
// //           (entry) =>
// //             entry.isFile() &&
// //             entry.name !== '.gitkeep' &&
// //             !entry.name.startsWith('.'),
// //         );

// //         if (files.length === 0) {
// //           continue;
// //         }

// //         fs.mkdirSync(canonicalDir, { recursive: true });

// //         for (const entry of files) {
// //           const sourcePath = path.join(legacyDir, entry.name);
// //           const destinationPath = path.join(canonicalDir, entry.name);

// //           // Never overwrite a canonical file with a legacy duplicate.
// //           if (!fs.existsSync(destinationPath)) {
// //             fs.copyFileSync(sourcePath, destinationPath);
// //           }
// //         }
// //       } catch (error) {
// //         // A legacy folder may be read-only. Keep the API running and log the
// //         // migration issue; new uploads still target the canonical directory.
// //         console.warn(
// //           `[Media Library] Could not migrate legacy uploads from ${legacyDir}:`,
// //           error,
// //         );
// //       }
// //     }
// //   }

// //   private ensureUploadDir(folder = this.mediaFolder) {
// //     const uploadDir = this.getUploadDir(folder);
// //     fs.mkdirSync(uploadDir, { recursive: true });
// //     this.migrateLegacyUploads(folder);
// //     return uploadDir;
// //   }

// //     private resolveFolder(folder?: string) {
// //     if (!folder) return this.mediaFolder;
// //     if (!this.uploadFolders.includes(folder)) {
// //       throw new BadRequestException('Invalid media folder');
// //     }
// //     return folder;
// //   }

// //   private getBaseUrl() {
// //     // The Nest API listens on 9999 locally. Production's public API host is
// //     // also present in the repository's deployment configuration.
// //     const fallback =
// //       process.env.NODE_ENV === 'development'
// //         ? 'http://localhost:9999'
// //         : 'https://api.hcinterior.in';

// //     const baseUrl = (process.env.BASE_URL || fallback).trim();
// //     const secureBaseUrl = baseUrl.replace(
// //       /^http:\/\/((?:api|apidev|staging|www)\.)?hcinterior\.in\b/i,
// //       'https://$1hcinterior.in',
// //     );

// //     return secureBaseUrl.replace(/\/+$/, '');
// //   }

// //   private buildMediaUrl(filename: string, folder = this.mediaFolder) {
// //     return `${this.getBaseUrl()}/uploads/${folder}/${filename}`;
// //   }

// //   private createFallbackAltText(filename: string) {
// //     const rawName = basename(filename, extname(filename));

// //     return rawName
// //       .replace(/[-_]+/g, ' ')
// //       .replace(/\s+/g, ' ')
// //       .trim() || 'Website image';
// //   }

// //   private guessMimeType(filename: string) {
// //     const extension = extname(filename).toLowerCase();

// //     if (extension === '.png') return 'image/png';
// //     if (extension === '.jpg' || extension === '.jpeg') return 'image/jpeg';
// //     if (extension === '.webp') return 'image/webp';
// //     if (extension === '.gif') return 'image/gif';
// //     if (extension === '.svg') return 'image/svg+xml';
// //     if (extension === '.avif') return 'image/avif';

// //     return 'application/octet-stream';
// //   }

// //   private cleanupTempFile(file?: Express.Multer.File | null) {
// //     if (file?.path && fs.existsSync(file.path)) {
// //       fs.unlinkSync(file.path);
// //     }
// //   }

// //   private formatMediaResponse(
// //     filename: string,
// //     asset?: MediaAsset | null,
// //     fileStats?: fs.Stats,
// //     folder = this.mediaFolder,
// //   ) {
// //     return {
// //       id: asset?.id ?? null,
// //       filename,
// //       folder,
// //       url: this.buildMediaUrl(filename, folder),
// //       alt_text: asset?.alt_text || this.createFallbackAltText(filename),
// //       original_name: asset?.original_name || filename,
// //       mime_type: asset?.mime_type || this.guessMimeType(filename),
// //       size_bytes: asset?.size_bytes ?? fileStats?.size ?? 0,
// //       created_at: asset?.created_at ?? fileStats?.birthtime ?? new Date(),
// //       updated_at: asset?.updated_at ?? fileStats?.mtime ?? new Date(),
// //       title: asset?.title || '',
// // description: asset?.description || '',
// // is_draft: asset?.is_draft ?? false,
// // width: asset?.width ?? null,
// // height: asset?.height ?? null,
// //     };
// //   }

// //   private async upsertMediaAsset(params: {
// //     filename: string;
// //     folder?: string;
// //     altText?: string | null;
// //     originalName?: string | null;
// //     mimeType?: string | null;
// //     sizeBytes?: number | null;
// //     title?: string | null;
// // description?: string | null;
// //   }) {
// //     const folder = params.folder || this.mediaFolder;
// //     const existingAsset = await this.mediaAssetRepository.findOne({
// //       where: {
// //         filename: params.filename,
// //         folder,
// //       },
// //     });

// //     const targetAsset = existingAsset || this.mediaAssetRepository.create({
// //       filename: params.filename,
// //       folder,
// //     });

// //     if (params.altText !== undefined) {
// //       const trimmedAlt = params.altText?.trim();
// //       targetAsset.alt_text = trimmedAlt || this.createFallbackAltText(params.filename);
// //     } else if (!targetAsset.alt_text) {
// //       targetAsset.alt_text = this.createFallbackAltText(params.filename);
// //     }

// //     if (params.originalName !== undefined) {
// //       targetAsset.original_name = params.originalName || params.filename;
// //     } else if (!targetAsset.original_name) {
// //       targetAsset.original_name = params.filename;
// //     }

// //     if (params.mimeType !== undefined) {
// //       targetAsset.mime_type = params.mimeType || this.guessMimeType(params.filename);
// //     } else if (!targetAsset.mime_type) {
// //       targetAsset.mime_type = this.guessMimeType(params.filename);
// //     }

// //     if (params.sizeBytes !== undefined && params.sizeBytes !== null) {
// //       targetAsset.size_bytes = params.sizeBytes;
// //     } else if (!targetAsset.size_bytes) {
// //       const filePath = path.join(this.ensureUploadDir(folder), params.filename);
// //       if (fs.existsSync(filePath)) {
// //         targetAsset.size_bytes = fs.statSync(filePath).size;
// //       }
// //     }

// //     if (params.title !== undefined) {
// //   targetAsset.title = params.title?.trim() || null;
// // }

// // if (params.description !== undefined) {
// //   targetAsset.description = params.description?.trim() || null;
// // }

// //     return this.mediaAssetRepository.save(targetAsset);
// //   }

// //   async uploadMedia(
// //   file: Express.Multer.File,
// //   altText: string,
// //   title?: string,
// //   description?: string,
// // ) {
// //     const trimmedAltText = altText?.trim();

// //     if (!trimmedAltText) {
// //       this.cleanupTempFile(file);
// //       throw new BadRequestException('Alt text is mandatory for uploaded images');
// //     }

// //     const mediaAsset = await this.upsertMediaAsset({
// //       filename: file.filename,
// //       altText: trimmedAltText,
// //       originalName: file.originalname,
// //       mimeType: file.mimetype,
// //       sizeBytes: file.size,
// //       title,
// // description,
// //     });

// //     return this.formatMediaResponse(file.filename, mediaAsset);
// //   }

// // // --- MAGIC CLONING SCRIPT: Gurugram to Noida Extension ---

// //   // --- MAGIC CLONING SCRIPT: Gurugram to Faridabad ---
// //   async duplicateGurugramToNoidaExtension() {
// //     // 1. Fetch all existing Gurugram records (Pages and Videos)
// //     const gurugramPages = await this.cmsParentChildRepository.find({ 
// //       where: { page_type: PageType.EXPERIENCE_CENTER_GURUGRAM } 
// //     });
// //     const gurugramVideos = await this.cmsParentChildRepository.find({ 
// //       where: { page_type: PageType.EXPERIENCE_CENTER_GURUGRAM_VIDEO } 
// //     });

// //     if (gurugramPages.length === 0 && gurugramVideos.length === 0) {
// //       return { message: "No Gurugram records found to copy!" };
// //     }

// //     // 2. Clone the pages, stripping the old IDs and changing the page_type
// //     const newFaridabadPages = gurugramPages.map(record => {
// //       return this.cmsParentChildRepository.create({
// //         page_type: PageType.EXPERIENCE_CENTER_NOIDA_EXTENSION,
// //         child_content: record.child_content,
// //         child_images: record.child_images
// //       });
// //     });

// //     // 3. Clone the videos
// //     const newFaridabadVideos = gurugramVideos.map(record => {
// //       return this.cmsParentChildRepository.create({
// //         page_type: PageType.EXPERIENCE_CENTER_NOIDA_EXTENSION_VIDEO,
// //         child_content: record.child_content,
// //         child_images: record.child_images
// //       });
// //     });

// //     // 4. Save everything to the database as brand new Faridabad records
// //     await this.cmsParentChildRepository.save([...newFaridabadPages, ...newFaridabadVideos]);

// //     return { 
// //       message: "Success! Gurugram data has been fully cloned to Noida Extension.",
// //       pagesCopied: newFaridabadPages.length,
// //       videosCopied: newFaridabadVideos.length
// //     };
// //   }

// //   // --- FIXED: Retrieve all images for Media Library ---
// //   async getAllMedia(searchQuery?: string) {
// //     // let allFiles = [];

// //     // for (const folder of this.uploadFolders) {
// //     //   const folderPath = path.join(process.cwd(), 'uploads', folder);
      
// //     //   if (!fs.existsSync(folderPath)) continue;

// //     //   const files = fs.readdirSync(folderPath)
// //     //     .filter((file) => file !== '.gitkeep' && !file.startsWith('.'))
// //     //     .map((filename) => {
// //     //       const stats = fs.statSync(path.join(folderPath, filename));
// //     //       // Format based on folder name
// //     //       return this.formatMediaResponse(filename, null, stats, folder);
// //     //     });

// //     //   allFiles.push(...files);
// //     // }

// //         let allFiles = [];

// //     // Load all saved alt texts once (single query)
// //     const assets = await this.mediaAssetRepository.find();
// //     const assetMap = new Map<string, MediaAsset>();
// //     assets.forEach((a) => assetMap.set(`${a.folder}/${a.filename}`, a));

// //     for (const folder of this.uploadFolders) {
// //       // Also copy uploads left by older deployments that used process.cwd().
// //       this.migrateLegacyUploads(folder);
// //       const folderPath = this.getUploadDir(folder);

// //       if (!fs.existsSync(folderPath)) continue;

// //       const files = fs.readdirSync(folderPath)
// //         .filter((file) => file !== '.gitkeep' && !file.startsWith('.'))
// //         .map((filename) => {
// //           const stats = fs.statSync(path.join(folderPath, filename));
// //           const asset = assetMap.get(`${folder}/${filename}`) || null;
// //           return this.formatMediaResponse(filename, asset, stats, folder);
// //         });

// //       allFiles.push(...files);
// //     }

// //     // Apply search filter if query exists
// //     if (searchQuery) {
// //       const lowerQuery = searchQuery.toLowerCase();
// //       allFiles = allFiles.filter(file => 
// //         file.filename.toLowerCase().includes(lowerQuery) || 
// //         file.original_name?.toLowerCase().includes(lowerQuery)
// //       );
// //     }

// //     return allFiles.sort((a, b) => 
// //       new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
// //     );
// //   }

// //   // async updateMediaAlt(targetFilename: string, altText: string) {
// //   //   const trimmedAltText = altText?.trim();

// //   //   if (!trimmedAltText) {
// //   //     throw new BadRequestException('Alt text is mandatory');
// //   //   }

// //   //   const uploadDir = this.ensureUploadDir();
// //   //   const targetPath = path.join(uploadDir, targetFilename);

// //   //   if (!fs.existsSync(targetPath)) {
// //   //     throw new NotFoundException('Image not found');
// //   //   }

// //   //   const fileStats = fs.statSync(targetPath);
// //   //   const asset = await this.upsertMediaAsset({
// //   //     filename: targetFilename,
// //   //     altText: trimmedAltText,
// //   //     originalName: targetFilename,
// //   //     mimeType: this.guessMimeType(targetFilename),
// //   //     sizeBytes: fileStats.size,
// //   //   });

// //   //   return {
// //   //     message: 'Alt text updated successfully.',
// //   //     media: this.formatMediaResponse(targetFilename, asset, fileStats),
// //   //   };
// //   // }

// //     async updateMediaAlt(targetFilename: string, altText: string, folder?: string) {
// //     const trimmedAltText = altText?.trim();

// //     if (!trimmedAltText) {
// //       throw new BadRequestException('Alt text is mandatory');
// //     }

// //     const safeFolder = this.resolveFolder(folder);
// //     const safeFilename = basename(targetFilename);
// //     const uploadDir = this.ensureUploadDir(safeFolder);
// //     const targetPath = path.join(uploadDir, safeFilename);

// //     if (!fs.existsSync(targetPath)) {
// //       throw new NotFoundException('Image not found');
// //     }

// //     const fileStats = fs.statSync(targetPath);
// //     const asset = await this.upsertMediaAsset({
// //       filename: safeFilename,
// //       folder: safeFolder,
// //       altText: trimmedAltText,
// //       originalName: safeFilename,
// //       mimeType: this.guessMimeType(safeFilename),
// //       sizeBytes: fileStats.size,
// //     });

// //     return {
// //       message: 'Alt text updated successfully.',
// //       media: this.formatMediaResponse(safeFilename, asset, fileStats, safeFolder),
// //     };
// //   }

// //   async updateMediaDraft(
// //   targetFilename: string,
// //   folder: string | undefined,
// //   isDraft: boolean,
// // ) {
// //   if (typeof isDraft !== 'boolean') {
// //     throw new BadRequestException('is_draft must be a boolean value');
// //   }

// //   const safeFolder = this.resolveFolder(folder);
// //   const safeFilename = basename(targetFilename || '');

// //   if (
// //     !safeFilename ||
// //     safeFilename !== targetFilename ||
// //     safeFilename.startsWith('.')
// //   ) {
// //     throw new BadRequestException('Invalid media filename');
// //   }

// //   if (
// //     safeFolder === 'parent-child' &&
// //     safeFilename.toLowerCase() === 'default.png' &&
// //     isDraft
// //   ) {
// //     throw new BadRequestException(
// //       'The default placeholder image cannot be moved to Draft',
// //     );
// //   }

// //   const uploadDir = this.ensureUploadDir(safeFolder);
// //   const targetPath = path.resolve(uploadDir, safeFilename);

// //   if (!fs.existsSync(targetPath)) {
// //     throw new NotFoundException('Image not found');
// //   }

// //   const fileStats = fs.lstatSync(targetPath);

// //   if (!fileStats.isFile() || fileStats.isSymbolicLink()) {
// //     throw new BadRequestException('Invalid media file');
// //   }

// //   const existingAsset = await this.mediaAssetRepository.findOne({
// //     where: {
// //       filename: safeFilename,
// //       folder: safeFolder,
// //     },
// //   });

// //   const asset = await this.upsertMediaAsset({
// //     filename: safeFilename,
// //     folder: safeFolder,
// //     altText: existingAsset?.alt_text ?? undefined,
// //     originalName: existingAsset?.original_name || safeFilename,
// //     mimeType: existingAsset?.mime_type || this.guessMimeType(safeFilename),
// //     sizeBytes: fileStats.size,
// //   });

// //   asset.is_draft = isDraft;

// //   const savedAsset = await this.mediaAssetRepository.save(asset);

// //   invalidateMediaDraftCache(safeFolder, safeFilename);

// //   return {
// //     message: isDraft
// //       ? 'Image moved to Draft successfully'
// //       : 'Image published successfully',

// //     media: this.formatMediaResponse(
// //       safeFilename,
// //       savedAsset,
// //       fileStats,
// //       safeFolder,
// //     ),
// //   };
// // }

// // getMediaPreviewFile(
// //   targetFilename: string,
// //   folder?: string,
// // ) {
// //   const safeFolder = this.resolveFolder(folder);
// //   const safeFilename = basename(targetFilename || '');

// //   if (
// //     !safeFilename ||
// //     safeFilename !== targetFilename ||
// //     safeFilename.startsWith('.')
// //   ) {
// //     throw new BadRequestException('Invalid media filename');
// //   }

// //   const uploadDir = this.ensureUploadDir(safeFolder);
// //   const targetPath = path.resolve(uploadDir, safeFilename);

// //   if (!fs.existsSync(targetPath)) {
// //     throw new NotFoundException('Image not found');
// //   }

// //   const stats = fs.lstatSync(targetPath);

// //   if (!stats.isFile() || stats.isSymbolicLink()) {
// //     throw new BadRequestException('Invalid media file');
// //   }

// //   return {
// //     filePath: targetPath,
// //     mimeType: this.guessMimeType(safeFilename),
// //   };
// // }

// //   async updateMediaDetails(
// //   targetFilename: string,
// //   data: {
// //     folder?: string;
// //     alt_text: string;
// //     title?: string;
// //     description?: string;
// //   },
// // ) {
// //   const folder = this.resolveFolder(data.folder);
// //   const filename = basename(targetFilename);

// //   const uploadDir = this.ensureUploadDir(folder);
// //   const targetPath = path.join(uploadDir, filename);

// //   if (!fs.existsSync(targetPath)) {
// //     throw new NotFoundException('Image not found');
// //   }

// //   if (!data.alt_text?.trim()) {
// //     throw new BadRequestException('Alt text is mandatory');
// //   }

// //   const stats = fs.statSync(targetPath);

// //   const asset = await this.upsertMediaAsset({
// //     filename,
// //     folder,
// //     altText: data.alt_text,
// //     title: data.title ?? '',
// //     description: data.description ?? '',
// //     originalName: filename,
// //     mimeType: this.guessMimeType(filename),
// //     sizeBytes: stats.size,
// //   });

// //   return {
// //     message: 'Image details updated successfully',
// //     media: this.formatMediaResponse(
// //       filename,
// //       asset,
// //       stats,
// //       folder,
// //     ),
// //   };
// // }

// //   async getAltMap() {
// //     const rows = await this.mediaAssetRepository.find({ select: ['filename', 'alt_text'] });
// //     return rows.reduce((map, r) => {
// //       if (r.alt_text) map[r.filename] = r.alt_text;
// //       return map;
// //     }, {} as Record<string, string>);
// //   }

// //   // --- Replace image without URL change ---
// //   // async replaceExistingImage(
// //   //   targetFilename: string,
// //   //   newFile: Express.Multer.File,
// //   //   altText?: string,
// //   // ) {
// //   //   const uploadDir = this.ensureUploadDir();
// //   //   const targetPath = path.join(uploadDir, targetFilename);
// //   //   const targetExtension = extname(targetFilename).toLowerCase();
// //   //   const newFileExtension = extname(newFile.originalname).toLowerCase();

// //   //   if (!fs.existsSync(targetPath)) {
// //   //     this.cleanupTempFile(newFile);
// //   //     throw new NotFoundException('Image not found');
// //   //   }

// //   //   if (targetExtension && newFileExtension && targetExtension !== newFileExtension) {
// //   //     this.cleanupTempFile(newFile);
// //   //     throw new BadRequestException(
// //   //       `Replacement image must use the same file format (${targetExtension}) to preserve the existing URL safely.`,
// //   //     );
// //   //   }

// //   //   fs.copyFileSync(newFile.path, targetPath);
// //   //   this.cleanupTempFile(newFile);

// //   //   const existingAsset = await this.mediaAssetRepository.findOne({
// //   //     where: {
// //   //       filename: targetFilename,
// //   //       folder: this.mediaFolder,
// //   //     },
// //   //   });
// //   //   const fileStats = fs.statSync(targetPath);
// //   //   const asset = await this.upsertMediaAsset({
// //   //     filename: targetFilename,
// //   //     altText:
// //   //       altText !== undefined
// //   //         ? altText
// //   //         : existingAsset?.alt_text || this.createFallbackAltText(targetFilename),
// //   //     originalName: newFile.originalname,
// //   //     mimeType: newFile.mimetype || this.guessMimeType(targetFilename),
// //   //     sizeBytes: fileStats.size,
// //   //   });

// //   //   return { 
// //   //     message: 'Image successfully replaced. Existing URL remains active.',
// //   //     media: this.formatMediaResponse(targetFilename, asset, fileStats),
// //   //   };
// //   // }

// //     async replaceExistingImage(
// //     targetFilename: string,
// //     newFile: Express.Multer.File,
// //     altText?: string,
// //     folder?: string,
// //   ) {
// //     const safeFolder = this.resolveFolder(folder);
// //     const safeFilename = basename(targetFilename);
// //     const uploadDir = this.ensureUploadDir(safeFolder);
// //     const targetPath = path.join(uploadDir, safeFilename);
// //     const targetExtension = extname(safeFilename).toLowerCase();
// //     const newFileExtension = extname(newFile.originalname).toLowerCase();

// //     if (!fs.existsSync(targetPath)) {
// //       this.cleanupTempFile(newFile);
// //       throw new NotFoundException('Image not found');
// //     }

// //     if (targetExtension && newFileExtension && targetExtension !== newFileExtension) {
// //       this.cleanupTempFile(newFile);
// //       throw new BadRequestException(
// //         `Replacement image must use the same file format (${targetExtension}) to preserve the existing URL safely.`,
// //       );
// //     }

// //     fs.copyFileSync(newFile.path, targetPath);
// //     this.cleanupTempFile(newFile);

// //     const existingAsset = await this.mediaAssetRepository.findOne({
// //       where: { filename: safeFilename, folder: safeFolder },
// //     });
// //     const fileStats = fs.statSync(targetPath);
// //     const asset = await this.upsertMediaAsset({
// //       filename: safeFilename,
// //       folder: safeFolder,
// //       altText:
// //         altText !== undefined
// //           ? altText
// //           : existingAsset?.alt_text || this.createFallbackAltText(safeFilename),
// //       originalName: newFile.originalname,
// //       mimeType: newFile.mimetype || this.guessMimeType(safeFilename),
// //       sizeBytes: fileStats.size,
// //     });

// //     return {
// //       message: 'Image successfully replaced. Existing URL remains active.',
// //       media: this.formatMediaResponse(safeFilename, asset, fileStats, safeFolder),
// //     };
// //   }
  
// //   async create(createCmsParentChildDto: CreateCmsParentChildDto): Promise<CmsParentChild> {
// //     const imagePath = createCmsParentChildDto.image ? basename(createCmsParentChildDto.image) : 'default.png';

// //     // const defaultImageCount = 
// //     //   createCmsParentChildDto.page_type === 'experience_center' || 
// //     //   createCmsParentChildDto.page_type === 'experience_center_gurugram' 
// //     //     ? 3 
// //     //     : 10;

// //         const THREE_IMAGE_TYPES = [
// //       'experience_center',
// //       'experience_center_gurugram',
// //       'experience_center_faridabad',
// //       'experience_center_noida_extension',
// //       'experience_center_new_delhi',
// //     ];

// //     const defaultImageCount = THREE_IMAGE_TYPES.includes(createCmsParentChildDto.page_type)
// //       ? 3
// //       : 10;

// //     const childImages = Array.from({ length: defaultImageCount }, () => ({ image: 'default.png' }));

// //     const createData = {
// //       page_type: createCmsParentChildDto.page_type,
// //       child_content: {
// //         title: createCmsParentChildDto.title,
// //         title_tag: createCmsParentChildDto.title_tag || "",
// //         description: createCmsParentChildDto.description,
// //         image: imagePath,
// //       },
// //       child_images: childImages, 
// //     };

// //     try {
// //       const result = await this.cmsParentChildRepository.save(createData);
// //       return result;
// //     } catch (error) {
// //       console.error('Error Saving Data:', error);
// //       throw error;
// //     }
// //   }

// //   findAll() {
// //     return this.cmsParentChildRepository.find();
// //   }

// //   async findById(id: number) {
// //     const parentChild = await this.cmsParentChildRepository.findOne({ where: { id } });
// //     if (!parentChild) {
// //       return null;
// //     }
// //     const baseUrl = `${process.env.BASE_URL}/uploads/parent-child/`;

// //     // const updatedChildContent = {
// //     //   title: parentChild.child_content.title,
// //     //   description: parentChild.child_content.description,
// //     //   image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
// //     // };

// //     const updatedChildContent = {
// //   ...parentChild.child_content,
// //   image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
// // };

// //     const updatedChildImages = parentChild.child_images.map(imageObj => ({
// //       ...imageObj,
// //       image: imageObj.image ? `${baseUrl}${imageObj.image}` : null,
// //     }));

// //     return {
// //       ...parentChild,
// //       child_content: updatedChildContent,
// //       child_images: updatedChildImages,
// //     };
// //   }

// //   async findAllByPageType(page_type: PageType) {
// //     const parentChildRecords = await this.cmsParentChildRepository.find({ where: { page_type }, order: { id: 'DESC' } });
// //     if (!parentChildRecords.length) {
// //       return [];
// //     }
// //     const baseUrl = `${process.env.BASE_URL}/uploads/parent-child/`;

// //     return parentChildRecords.map(parentChild => {
// //       const updatedChildContent = {
// //         ...parentChild.child_content,
// //         image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
// //       };

// //       const updatedChildImages = parentChild.child_images.map(imageObj => {
// //         const updatedImageObj = {};
// //         for (const key in imageObj) {
// //           if (imageObj.hasOwnProperty(key)) {
// //             // updatedImageObj[key] = imageObj[key] ? `${baseUrl}${imageObj[key]}` : null;
// //                         updatedImageObj[key] =
// //               key === 'image_alt'
// //                 ? imageObj[key]
// //                 : imageObj[key] ? `${baseUrl}${imageObj[key]}` : null;
// //           }
// //         }
// //         return updatedImageObj;
// //       });

// //       return {
// //         ...parentChild,
// //         child_content: updatedChildContent,
// //         child_images: updatedChildImages,
// //       };
// //     });
// //   }

// //   // async update(id: number, updateData: { title: string; description: string; image?: string })
// //   async update(id: number, updateData: Record<string, any>)
// //    {
// //     const existingRecord = await this.cmsParentChildRepository.findOne({ where: { id } });
// //     if (!existingRecord) {
// //       throw new Error('Record not found');
// //     }

// //     // const childContent = existingRecord.child_content;
// //     const childContent = { ...existingRecord.child_content };

// //     if (updateData.image) {
// //       // const imageName = basename(updateData.image); 
// //       // childContent.image = imageName;
// //       childContent.image = basename(updateData.image);
// //     }

// //     // childContent.title = updateData?.title;
// //     // childContent.description = updateData.description;
// //     for (const key of Object.keys(updateData)) {
// //     if (key === 'image' || key === 'childContentIndex') continue;
// //     if (updateData[key] !== undefined) {
// //       childContent[key] = updateData[key];
// //     }
// //   }

// //     existingRecord.child_content = childContent;

// //     await this.cmsParentChildRepository.save(existingRecord);
// //     return this.cmsParentChildRepository.findOne({ where: { id } });
// //   }

// //   async updateChildImage(id: number, childImageIndex: number, imagePath: string | null, imageAlt?: string) {
// //     const existingRecord = await this.cmsParentChildRepository.findOne({ where: { id } });
// //     if (!existingRecord) {
// //       throw new Error('Record not found');
// //     }

// //     if (childImageIndex < 0 || childImageIndex >= existingRecord.child_images.length) {
// //       throw new Error('Invalid child image index');
// //     }

// //     const childImages = existingRecord.child_images[childImageIndex];

// //     if (imagePath) {
// //       const imageName = basename(imagePath); 
// //       childImages.image = imageName;
// //     }
// //     if (imageAlt !== undefined) {
// //       childImages.image_alt = imageAlt;
// //     }

// //     existingRecord.child_images[childImageIndex] = childImages;

// //     await this.cmsParentChildRepository.save(existingRecord);
// //     return this.cmsParentChildRepository.findOne({ where: { id } });
// //   }

// //   remove(id: number) {
// //     return this.cmsParentChildRepository.delete(id);
// //   }
// // }





// import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// import { InjectRepository } from '@nestjs/typeorm';
// import { CmsParentChild, PageType } from './entities/cms_parent_child.entity';
// import { Repository } from 'typeorm';
// import { MediaAsset } from './entities/media-asset.entity';
// import { basename, extname } from 'path';
// import * as fs from 'fs';
// import * as path from 'path';

// import { getUploadsRoot } from '../common/utils/uploads-path';
// import { invalidateMediaDraftCache } from '../common/middleware/media-draft.middleware';

// @Injectable()
// export class CmsParentChildService {
//   private readonly mediaFolder = 'parent-child';

//   private readonly uploadFolders = [
//     'parent-child',
//     'portfolio-projects',
//     'cms-content',
//     'blog',
//     'experience-center',
//     'design-gallery',
//     'city',
//     'about',
//     'product',
//     'job-application',
//     'experience-center-assets',
//     'reallife-portfolio',
//     'popups',
//     'estimator-home',
//     'brand-partners',
//     'landing-replica',
//   ];

//   constructor(
//     @InjectRepository(CmsParentChild)
//     private readonly cmsParentChildRepository: Repository<CmsParentChild>,
//     @InjectRepository(MediaAsset)
//     private readonly mediaAssetRepository: Repository<MediaAsset>,
//   ) {}

//   // private getUploadDir(folder = this.mediaFolder) {
//   //   // This resolves to backend/uploads in both src and compiled dist layouts,
//   //   // matching AppModule and main.ts static-file serving configuration.
//   //   return path.resolve(__dirname, '..', '..', 'uploads', folder);
//   // }

//     private getUploadDir(folder = this.mediaFolder) {
//     return path.resolve(getUploadsRoot(), folder);
//   }

//   private migrateLegacyUploads(folder = this.mediaFolder) {
//     const canonicalDir = this.getUploadDir(folder);
//     const legacyDirs = [
//       path.resolve(process.cwd(), 'uploads', folder),
//       path.resolve(process.cwd(), 'backend', 'uploads', folder),
//       path.resolve(process.cwd(), '..', 'uploads', folder),
//       path.resolve(__dirname, '..', '..', 'uploads', folder), // old dist/uploads location
//     ];

//     for (const legacyDir of new Set(legacyDirs)) {
//       if (legacyDir === canonicalDir || !fs.existsSync(legacyDir)) {
//         continue;
//       }

//       try {
//         const entries = fs.readdirSync(legacyDir, { withFileTypes: true });
//         const files = entries.filter(
//           (entry) =>
//             entry.isFile() &&
//             entry.name !== '.gitkeep' &&
//             !entry.name.startsWith('.'),
//         );

//         if (files.length === 0) {
//           continue;
//         }

//         fs.mkdirSync(canonicalDir, { recursive: true });

//         for (const entry of files) {
//           const sourcePath = path.join(legacyDir, entry.name);
//           const destinationPath = path.join(canonicalDir, entry.name);

//           // Never overwrite a canonical file with a legacy duplicate.
//           if (!fs.existsSync(destinationPath)) {
//             fs.copyFileSync(sourcePath, destinationPath);
//           }
//         }
//       } catch (error) {
//         // A legacy folder may be read-only. Keep the API running and log the
//         // migration issue; new uploads still target the canonical directory.
//         console.warn(
//           `[Media Library] Could not migrate legacy uploads from ${legacyDir}:`,
//           error,
//         );
//       }
//     }
//   }

//   private ensureUploadDir(folder = this.mediaFolder) {
//     const uploadDir = this.getUploadDir(folder);
//     fs.mkdirSync(uploadDir, { recursive: true });
//     this.migrateLegacyUploads(folder);
//     return uploadDir;
//   }

//     private resolveFolder(folder?: string) {
//     if (!folder) return this.mediaFolder;
//     if (!this.uploadFolders.includes(folder)) {
//       throw new BadRequestException('Invalid media folder');
//     }
//     return folder;
//   }

//   private getBaseUrl() {
//     // The Nest API listens on 9999 locally. Production's public API host is
//     // also present in the repository's deployment configuration.
//     const fallback =
//       process.env.NODE_ENV === 'development'
//         ? 'http://localhost:9999'
//         : 'https://api.hcinterior.in';

//     const baseUrl = (process.env.BASE_URL || fallback).trim();
//     const secureBaseUrl = baseUrl.replace(
//       /^http:\/\/((?:api|apidev|staging|www)\.)?hcinterior\.in\b/i,
//       'https://$1hcinterior.in',
//     );

//     return secureBaseUrl.replace(/\/+$/, '');
//   }

//   private buildMediaUrl(filename: string, folder = this.mediaFolder) {
//     return `${this.getBaseUrl()}/uploads/${folder}/${filename}`;
//   }

//   private createFallbackAltText(filename: string) {
//     const rawName = basename(filename, extname(filename));

//     return rawName
//       .replace(/[-_]+/g, ' ')
//       .replace(/\s+/g, ' ')
//       .trim() || 'Website image';
//   }

//   private guessMimeType(filename: string) {
//     const extension = extname(filename).toLowerCase();

//     if (extension === '.png') return 'image/png';
//     if (extension === '.jpg' || extension === '.jpeg') return 'image/jpeg';
//     if (extension === '.webp') return 'image/webp';
//     if (extension === '.gif') return 'image/gif';
//     if (extension === '.svg') return 'image/svg+xml';
//     if (extension === '.avif') return 'image/avif';

//     return 'application/octet-stream';
//   }

//   private cleanupTempFile(file?: Express.Multer.File | null) {
//     if (file?.path && fs.existsSync(file.path)) {
//       fs.unlinkSync(file.path);
//     }
//   }

//   private formatMediaResponse(
//     filename: string,
//     asset?: MediaAsset | null,
//     fileStats?: fs.Stats,
//     folder = this.mediaFolder,
//   ) {
//     return {
//       id: asset?.id ?? null,
//       filename,
//       folder,
//       url: this.buildMediaUrl(filename, folder),
//       alt_text: asset?.alt_text || this.createFallbackAltText(filename),
//       original_name: asset?.original_name || filename,
//       mime_type: asset?.mime_type || this.guessMimeType(filename),
//       size_bytes: asset?.size_bytes ?? fileStats?.size ?? 0,
//       created_at: asset?.created_at ?? fileStats?.birthtime ?? new Date(),
//       updated_at: asset?.updated_at ?? fileStats?.mtime ?? new Date(),
//       title: asset?.title || '',
// description: asset?.description || '',
// is_draft: asset?.is_draft ?? false,
// width: asset?.width ?? null,
// height: asset?.height ?? null,
//     };
//   }

//   private async upsertMediaAsset(params: {
//     filename: string;
//     folder?: string;
//     altText?: string | null;
//     originalName?: string | null;
//     mimeType?: string | null;
//     sizeBytes?: number | null;
//     width?: number | null;
//     height?: number | null;
//     title?: string | null;
// description?: string | null;
//   }) {
//     const folder = params.folder || this.mediaFolder;
//     const existingAsset = await this.mediaAssetRepository.findOne({
//       where: {
//         filename: params.filename,
//         folder,
//       },
//     });

//     const targetAsset = existingAsset || this.mediaAssetRepository.create({
//       filename: params.filename,
//       folder,
//     });

//     if (params.altText !== undefined) {
//       const trimmedAlt = params.altText?.trim();
//       targetAsset.alt_text = trimmedAlt || this.createFallbackAltText(params.filename);
//     } else if (!targetAsset.alt_text) {
//       targetAsset.alt_text = this.createFallbackAltText(params.filename);
//     }

//     if (params.originalName !== undefined) {
//       targetAsset.original_name = params.originalName || params.filename;
//     } else if (!targetAsset.original_name) {
//       targetAsset.original_name = params.filename;
//     }

//     if (params.mimeType !== undefined) {
//       targetAsset.mime_type = params.mimeType || this.guessMimeType(params.filename);
//     } else if (!targetAsset.mime_type) {
//       targetAsset.mime_type = this.guessMimeType(params.filename);
//     }

//     if (params.sizeBytes !== undefined && params.sizeBytes !== null) {
//       targetAsset.size_bytes = params.sizeBytes;
//     } else if (!targetAsset.size_bytes) {
//       const filePath = path.join(this.ensureUploadDir(folder), params.filename);
//       if (fs.existsSync(filePath)) {
//         targetAsset.size_bytes = fs.statSync(filePath).size;
//       }
//     }

//     if (params.width !== undefined) targetAsset.width = params.width;
//     if (params.height !== undefined) targetAsset.height = params.height;

//     if (params.title !== undefined) {
//   targetAsset.title = params.title?.trim() || null;
// }

// if (params.description !== undefined) {
//   targetAsset.description = params.description?.trim() || null;
// }

//     return this.mediaAssetRepository.save(targetAsset);
//   }

//   async uploadMedia(
//   file: Express.Multer.File,
//   altText: string,
//   title?: string,
//   description?: string,
// ) {
//     const trimmedAltText = altText?.trim();

//     if (!trimmedAltText) {
//       this.cleanupTempFile(file);
//       throw new BadRequestException('Alt text is mandatory for uploaded images');
//     }

//     const mediaAsset = await this.upsertMediaAsset({
//       filename: file.filename,
//       altText: trimmedAltText,
//       originalName: file.originalname,
//       mimeType: file.mimetype,
//       sizeBytes: file.size,
//       width: (file as any).imageWidth ?? undefined,
//       height: (file as any).imageHeight ?? undefined,
//       title,
// description,
//     });

//     return this.formatMediaResponse(file.filename, mediaAsset);
//   }

// // --- MAGIC CLONING SCRIPT: Gurugram to Noida Extension ---

//   // --- MAGIC CLONING SCRIPT: Gurugram to Faridabad ---
//   async duplicateGurugramToNoidaExtension() {
//     // 1. Fetch all existing Gurugram records (Pages and Videos)
//     const gurugramPages = await this.cmsParentChildRepository.find({ 
//       where: { page_type: PageType.EXPERIENCE_CENTER_GURUGRAM } 
//     });
//     const gurugramVideos = await this.cmsParentChildRepository.find({ 
//       where: { page_type: PageType.EXPERIENCE_CENTER_GURUGRAM_VIDEO } 
//     });

//     if (gurugramPages.length === 0 && gurugramVideos.length === 0) {
//       return { message: "No Gurugram records found to copy!" };
//     }

//     // 2. Clone the pages, stripping the old IDs and changing the page_type
//     const newFaridabadPages = gurugramPages.map(record => {
//       return this.cmsParentChildRepository.create({
//         page_type: PageType.EXPERIENCE_CENTER_NOIDA_EXTENSION,
//         child_content: record.child_content,
//         child_images: record.child_images
//       });
//     });

//     // 3. Clone the videos
//     const newFaridabadVideos = gurugramVideos.map(record => {
//       return this.cmsParentChildRepository.create({
//         page_type: PageType.EXPERIENCE_CENTER_NOIDA_EXTENSION_VIDEO,
//         child_content: record.child_content,
//         child_images: record.child_images
//       });
//     });

//     // 4. Save everything to the database as brand new Faridabad records
//     await this.cmsParentChildRepository.save([...newFaridabadPages, ...newFaridabadVideos]);

//     return { 
//       message: "Success! Gurugram data has been fully cloned to Noida Extension.",
//       pagesCopied: newFaridabadPages.length,
//       videosCopied: newFaridabadVideos.length
//     };
//   }

//   // --- FIXED: Retrieve all images for Media Library ---
//   async getAllMedia(searchQuery?: string) {
//     // let allFiles = [];

//     // for (const folder of this.uploadFolders) {
//     //   const folderPath = path.join(process.cwd(), 'uploads', folder);
      
//     //   if (!fs.existsSync(folderPath)) continue;

//     //   const files = fs.readdirSync(folderPath)
//     //     .filter((file) => file !== '.gitkeep' && !file.startsWith('.'))
//     //     .map((filename) => {
//     //       const stats = fs.statSync(path.join(folderPath, filename));
//     //       // Format based on folder name
//     //       return this.formatMediaResponse(filename, null, stats, folder);
//     //     });

//     //   allFiles.push(...files);
//     // }

//         let allFiles = [];

//     // Load all saved alt texts once (single query)
//     const assets = await this.mediaAssetRepository.find();
//     const assetMap = new Map<string, MediaAsset>();
//     assets.forEach((a) => assetMap.set(`${a.folder}/${a.filename}`, a));

//     for (const folder of this.uploadFolders) {
//       // Also copy uploads left by older deployments that used process.cwd().
//       this.migrateLegacyUploads(folder);
//       const folderPath = this.getUploadDir(folder);

//       if (!fs.existsSync(folderPath)) continue;

//       const files = fs.readdirSync(folderPath)
//         .filter((file) => file !== '.gitkeep' && !file.startsWith('.'))
//         .map((filename) => {
//           const stats = fs.statSync(path.join(folderPath, filename));
//           const asset = assetMap.get(`${folder}/${filename}`) || null;
//           return this.formatMediaResponse(filename, asset, stats, folder);
//         });

//       allFiles.push(...files);
//     }

//     // Apply search filter if query exists
//     if (searchQuery) {
//       const lowerQuery = searchQuery.toLowerCase();
//       allFiles = allFiles.filter(file => 
//         file.filename.toLowerCase().includes(lowerQuery) || 
//         file.original_name?.toLowerCase().includes(lowerQuery)
//       );
//     }

//     return allFiles.sort((a, b) => 
//       new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
//     );
//   }

//   // async updateMediaAlt(targetFilename: string, altText: string) {
//   //   const trimmedAltText = altText?.trim();

//   //   if (!trimmedAltText) {
//   //     throw new BadRequestException('Alt text is mandatory');
//   //   }

//   //   const uploadDir = this.ensureUploadDir();
//   //   const targetPath = path.join(uploadDir, targetFilename);

//   //   if (!fs.existsSync(targetPath)) {
//   //     throw new NotFoundException('Image not found');
//   //   }

//   //   const fileStats = fs.statSync(targetPath);
//   //   const asset = await this.upsertMediaAsset({
//   //     filename: targetFilename,
//   //     altText: trimmedAltText,
//   //     originalName: targetFilename,
//   //     mimeType: this.guessMimeType(targetFilename),
//   //     sizeBytes: fileStats.size,
//   //   });

//   //   return {
//   //     message: 'Alt text updated successfully.',
//   //     media: this.formatMediaResponse(targetFilename, asset, fileStats),
//   //   };
//   // }

//     async updateMediaAlt(targetFilename: string, altText: string, folder?: string) {
//     const trimmedAltText = altText?.trim();

//     if (!trimmedAltText) {
//       throw new BadRequestException('Alt text is mandatory');
//     }

//     const safeFolder = this.resolveFolder(folder);
//     const safeFilename = basename(targetFilename);
//     const uploadDir = this.ensureUploadDir(safeFolder);
//     const targetPath = path.join(uploadDir, safeFilename);

//     if (!fs.existsSync(targetPath)) {
//       throw new NotFoundException('Image not found');
//     }

//     const fileStats = fs.statSync(targetPath);
//     const asset = await this.upsertMediaAsset({
//       filename: safeFilename,
//       folder: safeFolder,
//       altText: trimmedAltText,
//       originalName: safeFilename,
//       mimeType: this.guessMimeType(safeFilename),
//       sizeBytes: fileStats.size,
//     });

//     return {
//       message: 'Alt text updated successfully.',
//       media: this.formatMediaResponse(safeFilename, asset, fileStats, safeFolder),
//     };
//   }

//   async updateMediaDraft(
//   targetFilename: string,
//   folder: string | undefined,
//   isDraft: boolean,
// ) {
//   if (typeof isDraft !== 'boolean') {
//     throw new BadRequestException('is_draft must be a boolean value');
//   }

//   const safeFolder = this.resolveFolder(folder);
//   const safeFilename = basename(targetFilename || '');

//   if (
//     !safeFilename ||
//     safeFilename !== targetFilename ||
//     safeFilename.startsWith('.')
//   ) {
//     throw new BadRequestException('Invalid media filename');
//   }

//   if (
//     safeFolder === 'parent-child' &&
//     safeFilename.toLowerCase() === 'default.png' &&
//     isDraft
//   ) {
//     throw new BadRequestException(
//       'The default placeholder image cannot be moved to Draft',
//     );
//   }

//   const uploadDir = this.ensureUploadDir(safeFolder);
//   const targetPath = path.resolve(uploadDir, safeFilename);

//   if (!fs.existsSync(targetPath)) {
//     throw new NotFoundException('Image not found');
//   }

//   const fileStats = fs.lstatSync(targetPath);

//   if (!fileStats.isFile() || fileStats.isSymbolicLink()) {
//     throw new BadRequestException('Invalid media file');
//   }

//   const existingAsset = await this.mediaAssetRepository.findOne({
//     where: {
//       filename: safeFilename,
//       folder: safeFolder,
//     },
//   });

//   const asset = await this.upsertMediaAsset({
//     filename: safeFilename,
//     folder: safeFolder,
//     altText: existingAsset?.alt_text ?? undefined,
//     originalName: existingAsset?.original_name || safeFilename,
//     mimeType: existingAsset?.mime_type || this.guessMimeType(safeFilename),
//     sizeBytes: fileStats.size,
//   });

//   asset.is_draft = isDraft;

//   const savedAsset = await this.mediaAssetRepository.save(asset);

//   invalidateMediaDraftCache(safeFolder, safeFilename);

//   return {
//     message: isDraft
//       ? 'Image moved to Draft successfully'
//       : 'Image published successfully',

//     media: this.formatMediaResponse(
//       safeFilename,
//       savedAsset,
//       fileStats,
//       safeFolder,
//     ),
//   };
// }

// getMediaPreviewFile(
//   targetFilename: string,
//   folder?: string,
// ) {
//   const safeFolder = this.resolveFolder(folder);
//   const safeFilename = basename(targetFilename || '');

//   if (
//     !safeFilename ||
//     safeFilename !== targetFilename ||
//     safeFilename.startsWith('.')
//   ) {
//     throw new BadRequestException('Invalid media filename');
//   }

//   const uploadDir = this.ensureUploadDir(safeFolder);
//   const targetPath = path.resolve(uploadDir, safeFilename);

//   if (!fs.existsSync(targetPath)) {
//     throw new NotFoundException('Image not found');
//   }

//   const stats = fs.lstatSync(targetPath);

//   if (!stats.isFile() || stats.isSymbolicLink()) {
//     throw new BadRequestException('Invalid media file');
//   }

//   return {
//     filePath: targetPath,
//     mimeType: this.guessMimeType(safeFilename),
//   };
// }

//   async updateMediaDetails(
//   targetFilename: string,
//   data: {
//     folder?: string;
//     alt_text: string;
//     title?: string;
//     description?: string;
//   },
// ) {
//   const folder = this.resolveFolder(data.folder);
//   const filename = basename(targetFilename);

//   const uploadDir = this.ensureUploadDir(folder);
//   const targetPath = path.join(uploadDir, filename);

//   if (!fs.existsSync(targetPath)) {
//     throw new NotFoundException('Image not found');
//   }

//   if (!data.alt_text?.trim()) {
//     throw new BadRequestException('Alt text is mandatory');
//   }

//   const stats = fs.statSync(targetPath);

//   const asset = await this.upsertMediaAsset({
//     filename,
//     folder,
//     altText: data.alt_text,
//     title: data.title ?? '',
//     description: data.description ?? '',
//     originalName: filename,
//     mimeType: this.guessMimeType(filename),
//     sizeBytes: stats.size,
//   });

//   return {
//     message: 'Image details updated successfully',
//     media: this.formatMediaResponse(
//       filename,
//       asset,
//       stats,
//       folder,
//     ),
//   };
// }

//   async getAltMap() {
//     const rows = await this.mediaAssetRepository.find({ select: ['filename', 'alt_text'] });
//     return rows.reduce((map, r) => {
//       if (r.alt_text) map[r.filename] = r.alt_text;
//       return map;
//     }, {} as Record<string, string>);
//   }

//   // --- Replace image without URL change ---
//   // async replaceExistingImage(
//   //   targetFilename: string,
//   //   newFile: Express.Multer.File,
//   //   altText?: string,
//   // ) {
//   //   const uploadDir = this.ensureUploadDir();
//   //   const targetPath = path.join(uploadDir, targetFilename);
//   //   const targetExtension = extname(targetFilename).toLowerCase();
//   //   const newFileExtension = extname(newFile.originalname).toLowerCase();

//   //   if (!fs.existsSync(targetPath)) {
//   //     this.cleanupTempFile(newFile);
//   //     throw new NotFoundException('Image not found');
//   //   }

//   //   if (targetExtension && newFileExtension && targetExtension !== newFileExtension) {
//   //     this.cleanupTempFile(newFile);
//   //     throw new BadRequestException(
//   //       `Replacement image must use the same file format (${targetExtension}) to preserve the existing URL safely.`,
//   //     );
//   //   }

//   //   fs.copyFileSync(newFile.path, targetPath);
//   //   this.cleanupTempFile(newFile);

//   //   const existingAsset = await this.mediaAssetRepository.findOne({
//   //     where: {
//   //       filename: targetFilename,
//   //       folder: this.mediaFolder,
//   //     },
//   //   });
//   //   const fileStats = fs.statSync(targetPath);
//   //   const asset = await this.upsertMediaAsset({
//   //     filename: targetFilename,
//   //     altText:
//   //       altText !== undefined
//   //         ? altText
//   //         : existingAsset?.alt_text || this.createFallbackAltText(targetFilename),
//   //     originalName: newFile.originalname,
//   //     mimeType: newFile.mimetype || this.guessMimeType(targetFilename),
//   //     sizeBytes: fileStats.size,
//   //   });

//   //   return { 
//   //     message: 'Image successfully replaced. Existing URL remains active.',
//   //     media: this.formatMediaResponse(targetFilename, asset, fileStats),
//   //   };
//   // }

//     async replaceExistingImage(
//     targetFilename: string,
//     newFile: Express.Multer.File,
//     altText?: string,
//     folder?: string,
//   ) {
//     const safeFolder = this.resolveFolder(folder);
//     const safeFilename = basename(targetFilename);
//     const uploadDir = this.ensureUploadDir(safeFolder);
//     const targetPath = path.join(uploadDir, safeFilename);
//     const targetExtension = extname(safeFilename).toLowerCase();
//     const uploadedExtension = extname(newFile.filename || newFile.originalname).toLowerCase();
//     const normalizeExtension = (extension: string) => extension === '.jpeg' ? '.jpg' : extension;
//     const newFileExtension = normalizeExtension(uploadedExtension);

//     if (!fs.existsSync(targetPath)) {
//       this.cleanupTempFile(newFile);
//       throw new NotFoundException('Image not found');
//     }

//     if (targetExtension && newFileExtension && normalizeExtension(targetExtension) !== newFileExtension) {
//       this.cleanupTempFile(newFile);
//       throw new BadRequestException(
//         `Replacement image must use the same file format (${targetExtension}) to preserve the existing URL safely.`,
//       );
//     }

//     fs.copyFileSync(newFile.path, targetPath);
//     this.cleanupTempFile(newFile);

//     const existingAsset = await this.mediaAssetRepository.findOne({
//       where: { filename: safeFilename, folder: safeFolder },
//     });
//     const fileStats = fs.statSync(targetPath);
//     const asset = await this.upsertMediaAsset({
//       filename: safeFilename,
//       folder: safeFolder,
//       altText:
//         altText !== undefined
//           ? altText
//           : existingAsset?.alt_text || this.createFallbackAltText(safeFilename),
//       originalName: newFile.originalname,
//       mimeType: this.guessMimeType(safeFilename),
//       sizeBytes: fileStats.size,
//       width: (newFile as any).imageWidth ?? undefined,
//       height: (newFile as any).imageHeight ?? undefined,
//     });

//     return {
//       message: 'Image successfully replaced. Existing URL remains active.',
//       media: this.formatMediaResponse(safeFilename, asset, fileStats, safeFolder),
//     };
//   }
  
//   async create(createCmsParentChildDto: CreateCmsParentChildDto): Promise<CmsParentChild> {
//     const imagePath = createCmsParentChildDto.image ? basename(createCmsParentChildDto.image) : 'default.png';

//     // const defaultImageCount = 
//     //   createCmsParentChildDto.page_type === 'experience_center' || 
//     //   createCmsParentChildDto.page_type === 'experience_center_gurugram' 
//     //     ? 3 
//     //     : 10;

//         const THREE_IMAGE_TYPES = [
//       'experience_center',
//       'experience_center_gurugram',
//       'experience_center_faridabad',
//       'experience_center_noida_extension',
//       'experience_center_new_delhi',
//     ];

//     const defaultImageCount = THREE_IMAGE_TYPES.includes(createCmsParentChildDto.page_type)
//       ? 3
//       : 10;

//     const childImages = Array.from({ length: defaultImageCount }, () => ({ image: 'default.png' }));

//     const createData = {
//       page_type: createCmsParentChildDto.page_type,
//       child_content: {
//         title: createCmsParentChildDto.title,
//         title_tag: createCmsParentChildDto.title_tag || "",
//         description: createCmsParentChildDto.description,
//         image: imagePath,
//       },
//       child_images: childImages, 
//     };

//     try {
//       const result = await this.cmsParentChildRepository.save(createData);
//       return result;
//     } catch (error) {
//       console.error('Error Saving Data:', error);
//       throw error;
//     }
//   }

//   findAll() {
//     return this.cmsParentChildRepository.find();
//   }

//   async findById(id: number) {
//     const parentChild = await this.cmsParentChildRepository.findOne({ where: { id } });
//     if (!parentChild) {
//       return null;
//     }
//     const baseUrl = `${process.env.BASE_URL}/uploads/parent-child/`;

//     // const updatedChildContent = {
//     //   title: parentChild.child_content.title,
//     //   description: parentChild.child_content.description,
//     //   image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
//     // };

//     const updatedChildContent = {
//   ...parentChild.child_content,
//   image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
// };

//     const updatedChildImages = parentChild.child_images.map(imageObj => ({
//       ...imageObj,
//       image: imageObj.image ? `${baseUrl}${imageObj.image}` : null,
//     }));

//     return {
//       ...parentChild,
//       child_content: updatedChildContent,
//       child_images: updatedChildImages,
//     };
//   }

//   async findAllByPageType(page_type: PageType) {
//     const parentChildRecords = await this.cmsParentChildRepository.find({ where: { page_type }, order: { id: 'DESC' } });
//     if (!parentChildRecords.length) {
//       return [];
//     }
//     const baseUrl = `${process.env.BASE_URL}/uploads/parent-child/`;

//     return parentChildRecords.map(parentChild => {
//       const updatedChildContent = {
//         ...parentChild.child_content,
//         image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
//       };

//       const updatedChildImages = parentChild.child_images.map(imageObj => {
//         const updatedImageObj = {};
//         for (const key in imageObj) {
//           if (imageObj.hasOwnProperty(key)) {
//             // updatedImageObj[key] = imageObj[key] ? `${baseUrl}${imageObj[key]}` : null;
//                         updatedImageObj[key] =
//               key === 'image_alt'
//                 ? imageObj[key]
//                 : imageObj[key] ? `${baseUrl}${imageObj[key]}` : null;
//           }
//         }
//         return updatedImageObj;
//       });

//       return {
//         ...parentChild,
//         child_content: updatedChildContent,
//         child_images: updatedChildImages,
//       };
//     });
//   }

//   // async update(id: number, updateData: { title: string; description: string; image?: string })
//   async update(id: number, updateData: Record<string, any>)
//    {
//     const existingRecord = await this.cmsParentChildRepository.findOne({ where: { id } });
//     if (!existingRecord) {
//       throw new Error('Record not found');
//     }

//     // const childContent = existingRecord.child_content;
//     const childContent = { ...existingRecord.child_content };

//     if (updateData.image) {
//       // const imageName = basename(updateData.image); 
//       // childContent.image = imageName;
//       childContent.image = basename(updateData.image);
//     }

//     // childContent.title = updateData?.title;
//     // childContent.description = updateData.description;
//     for (const key of Object.keys(updateData)) {
//     if (key === 'image' || key === 'childContentIndex') continue;
//     if (updateData[key] !== undefined) {
//       childContent[key] = updateData[key];
//     }
//   }

//     existingRecord.child_content = childContent;

//     await this.cmsParentChildRepository.save(existingRecord);
//     return this.cmsParentChildRepository.findOne({ where: { id } });
//   }

//   async updateChildImage(id: number, childImageIndex: number, imagePath: string | null, imageAlt?: string) {
//     const existingRecord = await this.cmsParentChildRepository.findOne({ where: { id } });
//     if (!existingRecord) {
//       throw new Error('Record not found');
//     }

//     if (childImageIndex < 0 || childImageIndex >= existingRecord.child_images.length) {
//       throw new Error('Invalid child image index');
//     }

//     const childImages = existingRecord.child_images[childImageIndex];

//     if (imagePath) {
//       const imageName = basename(imagePath); 
//       childImages.image = imageName;
//     }
//     if (imageAlt !== undefined) {
//       childImages.image_alt = imageAlt;
//     }

//     existingRecord.child_images[childImageIndex] = childImages;

//     await this.cmsParentChildRepository.save(existingRecord);
//     return this.cmsParentChildRepository.findOne({ where: { id } });
//   }

//   remove(id: number) {
//     return this.cmsParentChildRepository.delete(id);
//   }
// }




// import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
// import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// import { InjectRepository } from '@nestjs/typeorm';
// import { CmsParentChild, PageType } from './entities/cms_parent_child.entity';
// import { Repository } from 'typeorm';
// import { MediaAsset } from './entities/media-asset.entity';
// import { basename, extname } from 'path';
// import * as fs from 'fs';
// import * as path from 'path';

// import { getUploadsRoot } from '../common/utils/uploads-path';
// import { invalidateMediaDraftCache } from '../common/middleware/media-draft.middleware';
// import { canPublishCmsContent, ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// @Injectable()
// export class CmsParentChildService {
//   private readonly mediaFolder = 'parent-child';

//   private readonly uploadFolders = [
//     'parent-child',
//     'portfolio-projects',
//     'cms-content',
//     'blog',
//     'experience-center',
//     'design-gallery',
//     'city',
//     'about',
//     'product',
//     'job-application',
//     'experience-center-assets',
//   ];

//   constructor(
//     @InjectRepository(CmsParentChild)
//     private readonly cmsParentChildRepository: Repository<CmsParentChild>,
//     @InjectRepository(MediaAsset)
//     private readonly mediaAssetRepository: Repository<MediaAsset>,
//   ) {}

//   // private getUploadDir(folder = this.mediaFolder) {
//   //   // This resolves to backend/uploads in both src and compiled dist layouts,
//   //   // matching AppModule and main.ts static-file serving configuration.
//   //   return path.resolve(__dirname, '..', '..', 'uploads', folder);
//   // }

//     private getUploadDir(folder = this.mediaFolder) {
//     return path.resolve(getUploadsRoot(), folder);
//   }

//   private migrateLegacyUploads(folder = this.mediaFolder) {
//     const canonicalDir = this.getUploadDir(folder);
//     const legacyDirs = [
//       path.resolve(process.cwd(), 'uploads', folder),
//       path.resolve(process.cwd(), 'backend', 'uploads', folder),
//       path.resolve(process.cwd(), '..', 'uploads', folder),
//       path.resolve(__dirname, '..', '..', 'uploads', folder), // old dist/uploads location
//     ];

//     for (const legacyDir of new Set(legacyDirs)) {
//       if (legacyDir === canonicalDir || !fs.existsSync(legacyDir)) {
//         continue;
//       }

//       try {
//         const entries = fs.readdirSync(legacyDir, { withFileTypes: true });
//         const files = entries.filter(
//           (entry) =>
//             entry.isFile() &&
//             entry.name !== '.gitkeep' &&
//             !entry.name.startsWith('.'),
//         );

//         if (files.length === 0) {
//           continue;
//         }

//         fs.mkdirSync(canonicalDir, { recursive: true });

//         for (const entry of files) {
//           const sourcePath = path.join(legacyDir, entry.name);
//           const destinationPath = path.join(canonicalDir, entry.name);

//           // Never overwrite a canonical file with a legacy duplicate.
//           if (!fs.existsSync(destinationPath)) {
//             fs.copyFileSync(sourcePath, destinationPath);
//           }
//         }
//       } catch (error) {
//         // A legacy folder may be read-only. Keep the API running and log the
//         // migration issue; new uploads still target the canonical directory.
//         console.warn(
//           `[Media Library] Could not migrate legacy uploads from ${legacyDir}:`,
//           error,
//         );
//       }
//     }
//   }

//   private ensureUploadDir(folder = this.mediaFolder) {
//     const uploadDir = this.getUploadDir(folder);
//     fs.mkdirSync(uploadDir, { recursive: true });
//     this.migrateLegacyUploads(folder);
//     return uploadDir;
//   }

//     private resolveFolder(folder?: string) {
//     if (!folder) return this.mediaFolder;
//     if (!this.uploadFolders.includes(folder)) {
//       throw new BadRequestException('Invalid media folder');
//     }
//     return folder;
//   }

//   private getBaseUrl() {
//     // The Nest API listens on 9999 locally. Production's public API host is
//     // also present in the repository's deployment configuration.
//     const fallback =
//       process.env.NODE_ENV === 'development'
//         ? 'http://localhost:9999'
//         : 'https://api.hcinterior.in';

//     const baseUrl = (process.env.BASE_URL || fallback).trim();
//     const secureBaseUrl = baseUrl.replace(
//       /^http:\/\/((?:api|apidev|staging|www)\.)?hcinterior\.in\b/i,
//       'https://$1hcinterior.in',
//     );

//     return secureBaseUrl.replace(/\/+$/, '');
//   }

//   private buildMediaUrl(filename: string, folder = this.mediaFolder) {
//     return `${this.getBaseUrl()}/uploads/${folder}/${filename}`;
//   }

//   private createFallbackAltText(filename: string) {
//     const rawName = basename(filename, extname(filename));

//     return rawName
//       .replace(/[-_]+/g, ' ')
//       .replace(/\s+/g, ' ')
//       .trim() || 'Website image';
//   }

//   private guessMimeType(filename: string) {
//     const extension = extname(filename).toLowerCase();

//     if (extension === '.png') return 'image/png';
//     if (extension === '.jpg' || extension === '.jpeg') return 'image/jpeg';
//     if (extension === '.webp') return 'image/webp';
//     if (extension === '.gif') return 'image/gif';
//     if (extension === '.svg') return 'image/svg+xml';
//     if (extension === '.avif') return 'image/avif';

//     return 'application/octet-stream';
//   }

//   private cleanupTempFile(file?: Express.Multer.File | null) {
//     if (file?.path && fs.existsSync(file.path)) {
//       fs.unlinkSync(file.path);
//     }
//   }

//   private formatMediaResponse(
//     filename: string,
//     asset?: MediaAsset | null,
//     fileStats?: fs.Stats,
//     folder = this.mediaFolder,
//   ) {
//     return {
//       id: asset?.id ?? null,
//       filename,
//       folder,
//       url: this.buildMediaUrl(filename, folder),
//       alt_text: asset?.alt_text || this.createFallbackAltText(filename),
//       original_name: asset?.original_name || filename,
//       mime_type: asset?.mime_type || this.guessMimeType(filename),
//       size_bytes: asset?.size_bytes ?? fileStats?.size ?? 0,
//       created_at: asset?.created_at ?? fileStats?.birthtime ?? new Date(),
//       updated_at: asset?.updated_at ?? fileStats?.mtime ?? new Date(),
//       title: asset?.title || '',
// description: asset?.description || '',
// is_draft: asset?.is_draft ?? false,
// width: asset?.width ?? null,
// height: asset?.height ?? null,
//     };
//   }

//   private async upsertMediaAsset(params: {
//     filename: string;
//     folder?: string;
//     altText?: string | null;
//     originalName?: string | null;
//     mimeType?: string | null;
//     sizeBytes?: number | null;
//     title?: string | null;
// description?: string | null;
//   }) {
//     const folder = params.folder || this.mediaFolder;
//     const existingAsset = await this.mediaAssetRepository.findOne({
//       where: {
//         filename: params.filename,
//         folder,
//       },
//     });

//     const targetAsset = existingAsset || this.mediaAssetRepository.create({
//       filename: params.filename,
//       folder,
//     });

//     if (params.altText !== undefined) {
//       const trimmedAlt = params.altText?.trim();
//       targetAsset.alt_text = trimmedAlt || this.createFallbackAltText(params.filename);
//     } else if (!targetAsset.alt_text) {
//       targetAsset.alt_text = this.createFallbackAltText(params.filename);
//     }

//     if (params.originalName !== undefined) {
//       targetAsset.original_name = params.originalName || params.filename;
//     } else if (!targetAsset.original_name) {
//       targetAsset.original_name = params.filename;
//     }

//     if (params.mimeType !== undefined) {
//       targetAsset.mime_type = params.mimeType || this.guessMimeType(params.filename);
//     } else if (!targetAsset.mime_type) {
//       targetAsset.mime_type = this.guessMimeType(params.filename);
//     }

//     if (params.sizeBytes !== undefined && params.sizeBytes !== null) {
//       targetAsset.size_bytes = params.sizeBytes;
//     } else if (!targetAsset.size_bytes) {
//       const filePath = path.join(this.ensureUploadDir(folder), params.filename);
//       if (fs.existsSync(filePath)) {
//         targetAsset.size_bytes = fs.statSync(filePath).size;
//       }
//     }

//     if (params.title !== undefined) {
//   targetAsset.title = params.title?.trim() || null;
// }

// if (params.description !== undefined) {
//   targetAsset.description = params.description?.trim() || null;
// }

//     return this.mediaAssetRepository.save(targetAsset);
//   }

//   async uploadMedia(
//   file: Express.Multer.File,
//   altText: string,
//   title?: string,
//   description?: string,
// ) {
//     const trimmedAltText = altText?.trim();

//     if (!trimmedAltText) {
//       this.cleanupTempFile(file);
//       throw new BadRequestException('Alt text is mandatory for uploaded images');
//     }

//     const mediaAsset = await this.upsertMediaAsset({
//       filename: file.filename,
//       altText: trimmedAltText,
//       originalName: file.originalname,
//       mimeType: file.mimetype,
//       sizeBytes: file.size,
//       title,
// description,
//     });

//     return this.formatMediaResponse(file.filename, mediaAsset);
//   }

// // --- MAGIC CLONING SCRIPT: Gurugram to Noida Extension ---

//   // --- MAGIC CLONING SCRIPT: Gurugram to Faridabad ---
//   async duplicateGurugramToNoidaExtension() {
//     // 1. Fetch all existing Gurugram records (Pages and Videos)
//     const gurugramPages = await this.cmsParentChildRepository.find({ 
//       where: { page_type: PageType.EXPERIENCE_CENTER_GURUGRAM } 
//     });
//     const gurugramVideos = await this.cmsParentChildRepository.find({ 
//       where: { page_type: PageType.EXPERIENCE_CENTER_GURUGRAM_VIDEO } 
//     });

//     if (gurugramPages.length === 0 && gurugramVideos.length === 0) {
//       return { message: "No Gurugram records found to copy!" };
//     }

//     // 2. Clone the pages, stripping the old IDs and changing the page_type
//     const newFaridabadPages = gurugramPages.map(record => {
//       return this.cmsParentChildRepository.create({
//         page_type: PageType.EXPERIENCE_CENTER_NOIDA_EXTENSION,
//         child_content: record.child_content,
//         child_images: record.child_images
//       });
//     });

//     // 3. Clone the videos
//     const newFaridabadVideos = gurugramVideos.map(record => {
//       return this.cmsParentChildRepository.create({
//         page_type: PageType.EXPERIENCE_CENTER_NOIDA_EXTENSION_VIDEO,
//         child_content: record.child_content,
//         child_images: record.child_images
//       });
//     });

//     // 4. Save everything to the database as brand new Faridabad records
//     await this.cmsParentChildRepository.save([...newFaridabadPages, ...newFaridabadVideos]);

//     return { 
//       message: "Success! Gurugram data has been fully cloned to Noida Extension.",
//       pagesCopied: newFaridabadPages.length,
//       videosCopied: newFaridabadVideos.length
//     };
//   }

//   // --- FIXED: Retrieve all images for Media Library ---
//   async getAllMedia(searchQuery?: string) {
//     // let allFiles = [];

//     // for (const folder of this.uploadFolders) {
//     //   const folderPath = path.join(process.cwd(), 'uploads', folder);
      
//     //   if (!fs.existsSync(folderPath)) continue;

//     //   const files = fs.readdirSync(folderPath)
//     //     .filter((file) => file !== '.gitkeep' && !file.startsWith('.'))
//     //     .map((filename) => {
//     //       const stats = fs.statSync(path.join(folderPath, filename));
//     //       // Format based on folder name
//     //       return this.formatMediaResponse(filename, null, stats, folder);
//     //     });

//     //   allFiles.push(...files);
//     // }

//         let allFiles = [];

//     // Load all saved alt texts once (single query)
//     const assets = await this.mediaAssetRepository.find();
//     const assetMap = new Map<string, MediaAsset>();
//     assets.forEach((a) => assetMap.set(`${a.folder}/${a.filename}`, a));

//     for (const folder of this.uploadFolders) {
//       // Also copy uploads left by older deployments that used process.cwd().
//       this.migrateLegacyUploads(folder);
//       const folderPath = this.getUploadDir(folder);

//       if (!fs.existsSync(folderPath)) continue;

//       const files = fs.readdirSync(folderPath)
//         .filter((file) => file !== '.gitkeep' && !file.startsWith('.'))
//         .map((filename) => {
//           const stats = fs.statSync(path.join(folderPath, filename));
//           const asset = assetMap.get(`${folder}/${filename}`) || null;
//           return this.formatMediaResponse(filename, asset, stats, folder);
//         });

//       allFiles.push(...files);
//     }

//     // Apply search filter if query exists
//     if (searchQuery) {
//       const lowerQuery = searchQuery.toLowerCase();
//       allFiles = allFiles.filter(file => 
//         file.filename.toLowerCase().includes(lowerQuery) || 
//         file.original_name?.toLowerCase().includes(lowerQuery)
//       );
//     }

//     return allFiles.sort((a, b) => 
//       new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
//     );
//   }

//   // async updateMediaAlt(targetFilename: string, altText: string) {
//   //   const trimmedAltText = altText?.trim();

//   //   if (!trimmedAltText) {
//   //     throw new BadRequestException('Alt text is mandatory');
//   //   }

//   //   const uploadDir = this.ensureUploadDir();
//   //   const targetPath = path.join(uploadDir, targetFilename);

//   //   if (!fs.existsSync(targetPath)) {
//   //     throw new NotFoundException('Image not found');
//   //   }

//   //   const fileStats = fs.statSync(targetPath);
//   //   const asset = await this.upsertMediaAsset({
//   //     filename: targetFilename,
//   //     altText: trimmedAltText,
//   //     originalName: targetFilename,
//   //     mimeType: this.guessMimeType(targetFilename),
//   //     sizeBytes: fileStats.size,
//   //   });

//   //   return {
//   //     message: 'Alt text updated successfully.',
//   //     media: this.formatMediaResponse(targetFilename, asset, fileStats),
//   //   };
//   // }

//     async updateMediaAlt(targetFilename: string, altText: string, folder?: string) {
//     const trimmedAltText = altText?.trim();

//     if (!trimmedAltText) {
//       throw new BadRequestException('Alt text is mandatory');
//     }

//     const safeFolder = this.resolveFolder(folder);
//     const safeFilename = basename(targetFilename);
//     const uploadDir = this.ensureUploadDir(safeFolder);
//     const targetPath = path.join(uploadDir, safeFilename);

//     if (!fs.existsSync(targetPath)) {
//       throw new NotFoundException('Image not found');
//     }

//     const fileStats = fs.statSync(targetPath);
//     const asset = await this.upsertMediaAsset({
//       filename: safeFilename,
//       folder: safeFolder,
//       altText: trimmedAltText,
//       originalName: safeFilename,
//       mimeType: this.guessMimeType(safeFilename),
//       sizeBytes: fileStats.size,
//     });

//     return {
//       message: 'Alt text updated successfully.',
//       media: this.formatMediaResponse(safeFilename, asset, fileStats, safeFolder),
//     };
//   }

//   async updateMediaDraft(
//   targetFilename: string,
//   folder: string | undefined,
//   isDraft: boolean,
// ) {
//   if (typeof isDraft !== 'boolean') {
//     throw new BadRequestException('is_draft must be a boolean value');
//   }

//   const safeFolder = this.resolveFolder(folder);
//   const safeFilename = basename(targetFilename || '');

//   if (
//     !safeFilename ||
//     safeFilename !== targetFilename ||
//     safeFilename.startsWith('.')
//   ) {
//     throw new BadRequestException('Invalid media filename');
//   }

//   if (
//     safeFolder === 'parent-child' &&
//     safeFilename.toLowerCase() === 'default.png' &&
//     isDraft
//   ) {
//     throw new BadRequestException(
//       'The default placeholder image cannot be moved to Draft',
//     );
//   }

//   const uploadDir = this.ensureUploadDir(safeFolder);
//   const targetPath = path.resolve(uploadDir, safeFilename);

//   if (!fs.existsSync(targetPath)) {
//     throw new NotFoundException('Image not found');
//   }

//   const fileStats = fs.lstatSync(targetPath);

//   if (!fileStats.isFile() || fileStats.isSymbolicLink()) {
//     throw new BadRequestException('Invalid media file');
//   }

//   const existingAsset = await this.mediaAssetRepository.findOne({
//     where: {
//       filename: safeFilename,
//       folder: safeFolder,
//     },
//   });

//   const asset = await this.upsertMediaAsset({
//     filename: safeFilename,
//     folder: safeFolder,
//     altText: existingAsset?.alt_text ?? undefined,
//     originalName: existingAsset?.original_name || safeFilename,
//     mimeType: existingAsset?.mime_type || this.guessMimeType(safeFilename),
//     sizeBytes: fileStats.size,
//   });

//   asset.is_draft = isDraft;

//   const savedAsset = await this.mediaAssetRepository.save(asset);

//   invalidateMediaDraftCache(safeFolder, safeFilename);

//   return {
//     message: isDraft
//       ? 'Image moved to Draft successfully'
//       : 'Image published successfully',

//     media: this.formatMediaResponse(
//       safeFilename,
//       savedAsset,
//       fileStats,
//       safeFolder,
//     ),
//   };
// }

// getMediaPreviewFile(
//   targetFilename: string,
//   folder?: string,
// ) {
//   const safeFolder = this.resolveFolder(folder);
//   const safeFilename = basename(targetFilename || '');

//   if (
//     !safeFilename ||
//     safeFilename !== targetFilename ||
//     safeFilename.startsWith('.')
//   ) {
//     throw new BadRequestException('Invalid media filename');
//   }

//   const uploadDir = this.ensureUploadDir(safeFolder);
//   const targetPath = path.resolve(uploadDir, safeFilename);

//   if (!fs.existsSync(targetPath)) {
//     throw new NotFoundException('Image not found');
//   }

//   const stats = fs.lstatSync(targetPath);

//   if (!stats.isFile() || stats.isSymbolicLink()) {
//     throw new BadRequestException('Invalid media file');
//   }

//   return {
//     filePath: targetPath,
//     mimeType: this.guessMimeType(safeFilename),
//   };
// }

//   async updateMediaDetails(
//   targetFilename: string,
//   data: {
//     folder?: string;
//     alt_text: string;
//     title?: string;
//     description?: string;
//   },
// ) {
//   const folder = this.resolveFolder(data.folder);
//   const filename = basename(targetFilename);

//   const uploadDir = this.ensureUploadDir(folder);
//   const targetPath = path.join(uploadDir, filename);

//   if (!fs.existsSync(targetPath)) {
//     throw new NotFoundException('Image not found');
//   }

//   if (!data.alt_text?.trim()) {
//     throw new BadRequestException('Alt text is mandatory');
//   }

//   const stats = fs.statSync(targetPath);

//   const asset = await this.upsertMediaAsset({
//     filename,
//     folder,
//     altText: data.alt_text,
//     title: data.title ?? '',
//     description: data.description ?? '',
//     originalName: filename,
//     mimeType: this.guessMimeType(filename),
//     sizeBytes: stats.size,
//   });

//   return {
//     message: 'Image details updated successfully',
//     media: this.formatMediaResponse(
//       filename,
//       asset,
//       stats,
//       folder,
//     ),
//   };
// }

//   async getAltMap() {
//     const rows = await this.mediaAssetRepository.find({ select: ['filename', 'alt_text'] });
//     return rows.reduce((map, r) => {
//       if (r.alt_text) map[r.filename] = r.alt_text;
//       return map;
//     }, {} as Record<string, string>);
//   }

//   // --- Replace image without URL change ---
//   // async replaceExistingImage(
//   //   targetFilename: string,
//   //   newFile: Express.Multer.File,
//   //   altText?: string,
//   // ) {
//   //   const uploadDir = this.ensureUploadDir();
//   //   const targetPath = path.join(uploadDir, targetFilename);
//   //   const targetExtension = extname(targetFilename).toLowerCase();
//   //   const newFileExtension = extname(newFile.originalname).toLowerCase();

//   //   if (!fs.existsSync(targetPath)) {
//   //     this.cleanupTempFile(newFile);
//   //     throw new NotFoundException('Image not found');
//   //   }

//   //   if (targetExtension && newFileExtension && targetExtension !== newFileExtension) {
//   //     this.cleanupTempFile(newFile);
//   //     throw new BadRequestException(
//   //       `Replacement image must use the same file format (${targetExtension}) to preserve the existing URL safely.`,
//   //     );
//   //   }

//   //   fs.copyFileSync(newFile.path, targetPath);
//   //   this.cleanupTempFile(newFile);

//   //   const existingAsset = await this.mediaAssetRepository.findOne({
//   //     where: {
//   //       filename: targetFilename,
//   //       folder: this.mediaFolder,
//   //     },
//   //   });
//   //   const fileStats = fs.statSync(targetPath);
//   //   const asset = await this.upsertMediaAsset({
//   //     filename: targetFilename,
//   //     altText:
//   //       altText !== undefined
//   //         ? altText
//   //         : existingAsset?.alt_text || this.createFallbackAltText(targetFilename),
//   //     originalName: newFile.originalname,
//   //     mimeType: newFile.mimetype || this.guessMimeType(targetFilename),
//   //     sizeBytes: fileStats.size,
//   //   });

//   //   return { 
//   //     message: 'Image successfully replaced. Existing URL remains active.',
//   //     media: this.formatMediaResponse(targetFilename, asset, fileStats),
//   //   };
//   // }

//     async replaceExistingImage(
//     targetFilename: string,
//     newFile: Express.Multer.File,
//     altText?: string,
//     folder?: string,
//   ) {
//     const safeFolder = this.resolveFolder(folder);
//     const safeFilename = basename(targetFilename);
//     const uploadDir = this.ensureUploadDir(safeFolder);
//     const targetPath = path.join(uploadDir, safeFilename);
//     const targetExtension = extname(safeFilename).toLowerCase();
//     const newFileExtension = extname(newFile.originalname).toLowerCase();

//     if (!fs.existsSync(targetPath)) {
//       this.cleanupTempFile(newFile);
//       throw new NotFoundException('Image not found');
//     }

//     if (targetExtension && newFileExtension && targetExtension !== newFileExtension) {
//       this.cleanupTempFile(newFile);
//       throw new BadRequestException(
//         `Replacement image must use the same file format (${targetExtension}) to preserve the existing URL safely.`,
//       );
//     }

//     fs.copyFileSync(newFile.path, targetPath);
//     this.cleanupTempFile(newFile);

//     const existingAsset = await this.mediaAssetRepository.findOne({
//       where: { filename: safeFilename, folder: safeFolder },
//     });
//     const fileStats = fs.statSync(targetPath);
//     const asset = await this.upsertMediaAsset({
//       filename: safeFilename,
//       folder: safeFolder,
//       altText:
//         altText !== undefined
//           ? altText
//           : existingAsset?.alt_text || this.createFallbackAltText(safeFilename),
//       originalName: newFile.originalname,
//       mimeType: newFile.mimetype || this.guessMimeType(safeFilename),
//       sizeBytes: fileStats.size,
//     });

//     return {
//       message: 'Image successfully replaced. Existing URL remains active.',
//       media: this.formatMediaResponse(safeFilename, asset, fileStats, safeFolder),
//     };
//   }
  
//   async create(createCmsParentChildDto: CreateCmsParentChildDto): Promise<CmsParentChild> {
//     const imagePath = createCmsParentChildDto.image ? basename(createCmsParentChildDto.image) : 'default.png';

//     // const defaultImageCount = 
//     //   createCmsParentChildDto.page_type === 'experience_center' || 
//     //   createCmsParentChildDto.page_type === 'experience_center_gurugram' 
//     //     ? 3 
//     //     : 10;

//         const THREE_IMAGE_TYPES = [
//       'experience_center',
//       'experience_center_gurugram',
//       'experience_center_faridabad',
//       'experience_center_noida_extension',
//       'experience_center_new_delhi',
//     ];

//     const defaultImageCount = THREE_IMAGE_TYPES.includes(createCmsParentChildDto.page_type)
//       ? 3
//       : 10;

//     const childImages = Array.from({ length: defaultImageCount }, () => ({ image: 'default.png' }));

//     const createData = {
//       page_type: createCmsParentChildDto.page_type,
//       child_content: {
//         title: createCmsParentChildDto.title,
//         title_tag: createCmsParentChildDto.title_tag || "",
//         description: createCmsParentChildDto.description,
//         image: imagePath,
//       },
//       child_images: childImages, 
//     };

//     try {
//       const result = await this.cmsParentChildRepository.save(createData);
//       return result;
//     } catch (error) {
//       console.error('Error Saving Data:', error);
//       throw error;
//     }
//   }

//   findAll() {
//     return this.cmsParentChildRepository.find();
//   }

//   async findById(id: number) {
//     const parentChild = await this.cmsParentChildRepository.findOne({ where: { id } });
//     if (!parentChild) {
//       return null;
//     }
//     const baseUrl = `${process.env.BASE_URL}/uploads/parent-child/`;

//     // const updatedChildContent = {
//     //   title: parentChild.child_content.title,
//     //   description: parentChild.child_content.description,
//     //   image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
//     // };

//     const updatedChildContent = {
//   ...parentChild.child_content,
//   image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
// };

//     const updatedChildImages = parentChild.child_images.map(imageObj => ({
//       ...imageObj,
//       image: imageObj.image ? `${baseUrl}${imageObj.image}` : null,
//     }));

//     return {
//       ...parentChild,
//       child_content: updatedChildContent,
//       child_images: updatedChildImages,
//     };
//   }

//   async findAllByPageType(page_type: PageType) {
//     const parentChildRecords = await this.cmsParentChildRepository.find({ where: { page_type }, order: { id: 'DESC' } });
//     if (!parentChildRecords.length) {
//       return [];
//     }
//     const baseUrl = `${process.env.BASE_URL}/uploads/parent-child/`;

//     return parentChildRecords.map(parentChild => {
//       const updatedChildContent = {
//         ...parentChild.child_content,
//         image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
//       };

//       const updatedChildImages = parentChild.child_images.map(imageObj => {
//         const updatedImageObj = {};
//         for (const key in imageObj) {
//           if (imageObj.hasOwnProperty(key)) {
//             // updatedImageObj[key] = imageObj[key] ? `${baseUrl}${imageObj[key]}` : null;
//                         updatedImageObj[key] =
//               key === 'image_alt'
//                 ? imageObj[key]
//                 : imageObj[key] ? `${baseUrl}${imageObj[key]}` : null;
//           }
//         }
//         return updatedImageObj;
//       });

//       return {
//         ...parentChild,
//         child_content: updatedChildContent,
//         child_images: updatedChildImages,
//       };
//     });
//   }

//   // async update(id: number, updateData: { title: string; description: string; image?: string })
//   async update(id: number, updateData: Record<string, any>)
//    {
//     const existingRecord = await this.cmsParentChildRepository.findOne({ where: { id } });
//     if (!existingRecord) {
//       throw new Error('Record not found');
//     }

//     // const childContent = existingRecord.child_content;
//     const childContent = { ...existingRecord.child_content };

//     if (updateData.image) {
//       // const imageName = basename(updateData.image); 
//       // childContent.image = imageName;
//       childContent.image = basename(updateData.image);
//     }

//     // childContent.title = updateData?.title;
//     // childContent.description = updateData.description;
//     for (const key of Object.keys(updateData)) {
//     if (key === 'image' || key === 'childContentIndex') continue;
//     if (updateData[key] !== undefined) {
//       childContent[key] = updateData[key];
//     }
//   }

//     existingRecord.child_content = childContent;

//     await this.cmsParentChildRepository.save(existingRecord);
//     return this.cmsParentChildRepository.findOne({ where: { id } });
//   }

//   async updateChildImage(id: number, childImageIndex: number, imagePath: string | null, imageAlt?: string) {
//     const existingRecord = await this.cmsParentChildRepository.findOne({ where: { id } });
//     if (!existingRecord) {
//       throw new Error('Record not found');
//     }

//     if (childImageIndex < 0 || childImageIndex >= existingRecord.child_images.length) {
//       throw new Error('Invalid child image index');
//     }

//     const childImages = existingRecord.child_images[childImageIndex];

//     if (imagePath) {
//       const imageName = basename(imagePath); 
//       childImages.image = imageName;
//     }
//     if (imageAlt !== undefined) {
//       childImages.image_alt = imageAlt;
//     }

//     existingRecord.child_images[childImageIndex] = childImages;

//     await this.cmsParentChildRepository.save(existingRecord);
//     return this.cmsParentChildRepository.findOne({ where: { id } });
//   }

//   remove(id: number) {
//     return this.cmsParentChildRepository.delete(id);
//   }
// }





import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CmsParentChild, PageType } from './entities/cms_parent_child.entity';
import { Repository } from 'typeorm';
import { MediaAsset } from './entities/media-asset.entity';
import { basename, extname } from 'path';
import * as fs from 'fs';
import * as path from 'path';

import { getUploadsRoot } from '../common/utils/uploads-path';
import { invalidateMediaDraftCache } from '../common/middleware/media-draft.middleware';
import { canPublishCmsContent, ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

@Injectable()
export class CmsParentChildService {
  private readonly mediaFolder = 'parent-child';

  private readonly uploadFolders = [
    'parent-child',
    'portfolio-projects',
    'cms-content',
    'blog',
    'experience-center',
    'design-gallery',
    'city',
    'about',
    'product',
    'job-application',
    'experience-center-assets',
    'reallife-portfolio',
    'popups',
    'estimator-home',
    'brand-partners',
    'landing-replica',
  ];

  constructor(
    @InjectRepository(CmsParentChild)
    private readonly cmsParentChildRepository: Repository<CmsParentChild>,
    @InjectRepository(MediaAsset)
    private readonly mediaAssetRepository: Repository<MediaAsset>,
  ) {}

  // private getUploadDir(folder = this.mediaFolder) {
  //   // This resolves to backend/uploads in both src and compiled dist layouts,
  //   // matching AppModule and main.ts static-file serving configuration.
  //   return path.resolve(__dirname, '..', '..', 'uploads', folder);
  // }

    private getUploadDir(folder = this.mediaFolder) {
    return path.resolve(getUploadsRoot(), folder);
  }

  private migrateLegacyUploads(folder = this.mediaFolder) {
    const canonicalDir = this.getUploadDir(folder);
    const legacyDirs = [
      path.resolve(process.cwd(), 'uploads', folder),
      path.resolve(process.cwd(), 'backend', 'uploads', folder),
      path.resolve(process.cwd(), '..', 'uploads', folder),
      path.resolve(__dirname, '..', '..', 'uploads', folder), // old dist/uploads location
    ];

    for (const legacyDir of new Set(legacyDirs)) {
      if (legacyDir === canonicalDir || !fs.existsSync(legacyDir)) {
        continue;
      }

      try {
        const entries = fs.readdirSync(legacyDir, { withFileTypes: true });
        const files = entries.filter(
          (entry) =>
            entry.isFile() &&
            entry.name !== '.gitkeep' &&
            !entry.name.startsWith('.'),
        );

        if (files.length === 0) {
          continue;
        }

        fs.mkdirSync(canonicalDir, { recursive: true });

        for (const entry of files) {
          const sourcePath = path.join(legacyDir, entry.name);
          const destinationPath = path.join(canonicalDir, entry.name);

          // Never overwrite a canonical file with a legacy duplicate.
          if (!fs.existsSync(destinationPath)) {
            fs.copyFileSync(sourcePath, destinationPath);
          }
        }
      } catch (error) {
        // A legacy folder may be read-only. Keep the API running and log the
        // migration issue; new uploads still target the canonical directory.
        console.warn(
          `[Media Library] Could not migrate legacy uploads from ${legacyDir}:`,
          error,
        );
      }
    }
  }

  private ensureUploadDir(folder = this.mediaFolder) {
    const uploadDir = this.getUploadDir(folder);
    fs.mkdirSync(uploadDir, { recursive: true });
    this.migrateLegacyUploads(folder);
    return uploadDir;
  }

    private resolveFolder(folder?: string) {
    if (!folder) return this.mediaFolder;
    if (!this.uploadFolders.includes(folder)) {
      throw new BadRequestException('Invalid media folder');
    }
    return folder;
  }

  private getBaseUrl() {
    // The Nest API listens on 9999 locally. Production's public API host is
    // also present in the repository's deployment configuration.
    const fallback =
      process.env.NODE_ENV === 'development'
        ? 'http://localhost:9999'
        : 'https://api.hcinterior.in';

    const baseUrl = (process.env.BASE_URL || fallback).trim();
    const secureBaseUrl = baseUrl.replace(
      /^http:\/\/((?:api|apidev|staging|www)\.)?hcinterior\.in\b/i,
      'https://$1hcinterior.in',
    );

    return secureBaseUrl.replace(/\/+$/, '');
  }

  private buildMediaUrl(filename: string, folder = this.mediaFolder) {
    return `${this.getBaseUrl()}/uploads/${folder}/${filename}`;
  }

  private createFallbackAltText(filename: string) {
    const rawName = basename(filename, extname(filename));

    return rawName
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || 'Website image';
  }

  private guessMimeType(filename: string) {
    const extension = extname(filename).toLowerCase();

    if (extension === '.png') return 'image/png';
    if (extension === '.jpg' || extension === '.jpeg') return 'image/jpeg';
    if (extension === '.webp') return 'image/webp';
    if (extension === '.gif') return 'image/gif';
    if (extension === '.svg') return 'image/svg+xml';
    if (extension === '.avif') return 'image/avif';
    if (extension === '.mp4' || extension === '.m4v') return 'video/mp4';
    if (extension === '.webm') return 'video/webm';
    if (extension === '.mov') return 'video/quicktime';

    return 'application/octet-stream';
  }

  private cleanupTempFile(file?: Express.Multer.File | null) {
    if (file?.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
  }

  private formatMediaResponse(
    filename: string,
    asset?: MediaAsset | null,
    fileStats?: fs.Stats,
    folder = this.mediaFolder,
  ) {
    return {
      id: asset?.id ?? null,
      filename,
      folder,
      url: this.buildMediaUrl(filename, folder),
      alt_text: asset?.alt_text || this.createFallbackAltText(filename),
      original_name: asset?.original_name || filename,
      mime_type: asset?.mime_type || this.guessMimeType(filename),
      size_bytes: asset?.size_bytes ?? fileStats?.size ?? 0,
      created_at: asset?.created_at ?? fileStats?.birthtime ?? new Date(),
      updated_at: asset?.updated_at ?? fileStats?.mtime ?? new Date(),
      title: asset?.title || '',
description: asset?.description || '',
is_draft: asset?.is_draft ?? false,
is_trashed: asset?.is_trashed ?? false,
trashed_at: asset?.trashed_at ?? null,
trashed_by: asset?.trashed_by ?? null,
width: asset?.width ?? null,
height: asset?.height ?? null,
    };
  }

  private async upsertMediaAsset(params: {
    filename: string;
    folder?: string;
    altText?: string | null;
    originalName?: string | null;
    mimeType?: string | null;
    sizeBytes?: number | null;
    width?: number | null;
    height?: number | null;
    title?: string | null;
description?: string | null;
  }) {
    const folder = params.folder || this.mediaFolder;
    const existingAsset = await this.mediaAssetRepository.findOne({
      where: {
        filename: params.filename,
        folder,
      },
    });

    const targetAsset = existingAsset || this.mediaAssetRepository.create({
      filename: params.filename,
      folder,
    });

    if (params.altText !== undefined) {
      const trimmedAlt = params.altText?.trim();
      targetAsset.alt_text = trimmedAlt || this.createFallbackAltText(params.filename);
    } else if (!targetAsset.alt_text) {
      targetAsset.alt_text = this.createFallbackAltText(params.filename);
    }

    if (params.originalName !== undefined) {
      targetAsset.original_name = params.originalName || params.filename;
    } else if (!targetAsset.original_name) {
      targetAsset.original_name = params.filename;
    }

    if (params.mimeType !== undefined) {
      targetAsset.mime_type = params.mimeType || this.guessMimeType(params.filename);
    } else if (!targetAsset.mime_type) {
      targetAsset.mime_type = this.guessMimeType(params.filename);
    }

    if (params.sizeBytes !== undefined && params.sizeBytes !== null) {
      targetAsset.size_bytes = params.sizeBytes;
    } else if (!targetAsset.size_bytes) {
      const filePath = path.join(this.ensureUploadDir(folder), params.filename);
      if (fs.existsSync(filePath)) {
        targetAsset.size_bytes = fs.statSync(filePath).size;
      }
    }

    if (params.width !== undefined) targetAsset.width = params.width;
    if (params.height !== undefined) targetAsset.height = params.height;

    if (params.title !== undefined) {
  targetAsset.title = params.title?.trim() || null;
}

if (params.description !== undefined) {
  targetAsset.description = params.description?.trim() || null;
}

    return this.mediaAssetRepository.save(targetAsset);
  }

  async uploadMedia(
  file: Express.Multer.File,
  altText: string,
  title?: string,
  description?: string,
) {
    const trimmedAltText = altText?.trim();

    if (!trimmedAltText) {
      this.cleanupTempFile(file);
      throw new BadRequestException('Alt text is mandatory for uploaded images');
    }

    const mediaAsset = await this.upsertMediaAsset({
      filename: file.filename,
      altText: trimmedAltText,
      originalName: file.originalname,
      mimeType: file.mimetype,
      sizeBytes: file.size,
      width: (file as any).imageWidth ?? undefined,
      height: (file as any).imageHeight ?? undefined,
      title,
description,
    });

    return this.formatMediaResponse(file.filename, mediaAsset);
  }

// --- MAGIC CLONING SCRIPT: Gurugram to Noida Extension ---

  // --- MAGIC CLONING SCRIPT: Gurugram to Faridabad ---
  async duplicateGurugramToNoidaExtension() {
    // 1. Fetch all existing Gurugram records (Pages and Videos)
    const gurugramPages = await this.cmsParentChildRepository.find({ 
      where: { page_type: PageType.EXPERIENCE_CENTER_GURUGRAM } 
    });
    const gurugramVideos = await this.cmsParentChildRepository.find({ 
      where: { page_type: PageType.EXPERIENCE_CENTER_GURUGRAM_VIDEO } 
    });

    if (gurugramPages.length === 0 && gurugramVideos.length === 0) {
      return { message: "No Gurugram records found to copy!" };
    }

    // 2. Clone the pages, stripping the old IDs and changing the page_type
    const newFaridabadPages = gurugramPages.map(record => {
      return this.cmsParentChildRepository.create({
        page_type: PageType.EXPERIENCE_CENTER_NOIDA_EXTENSION,
        child_content: record.child_content,
        child_images: record.child_images
      });
    });

    // 3. Clone the videos
    const newFaridabadVideos = gurugramVideos.map(record => {
      return this.cmsParentChildRepository.create({
        page_type: PageType.EXPERIENCE_CENTER_NOIDA_EXTENSION_VIDEO,
        child_content: record.child_content,
        child_images: record.child_images
      });
    });

    // 4. Save everything to the database as brand new Faridabad records
    await this.cmsParentChildRepository.save([...newFaridabadPages, ...newFaridabadVideos]);

    return { 
      message: "Success! Gurugram data has been fully cloned to Noida Extension.",
      pagesCopied: newFaridabadPages.length,
      videosCopied: newFaridabadVideos.length
    };
  }

  // --- FIXED: Retrieve all images for Media Library ---
  async getAllMedia(searchQuery?: string) {
    // let allFiles = [];

    // for (const folder of this.uploadFolders) {
    //   const folderPath = path.join(process.cwd(), 'uploads', folder);
      
    //   if (!fs.existsSync(folderPath)) continue;

    //   const files = fs.readdirSync(folderPath)
    //     .filter((file) => file !== '.gitkeep' && !file.startsWith('.'))
    //     .map((filename) => {
    //       const stats = fs.statSync(path.join(folderPath, filename));
    //       // Format based on folder name
    //       return this.formatMediaResponse(filename, null, stats, folder);
    //     });

    //   allFiles.push(...files);
    // }

        let allFiles = [];

    // Load all saved alt texts once (single query)
    const assets = await this.mediaAssetRepository.find();
    const assetMap = new Map<string, MediaAsset>();
    assets.forEach((a) => assetMap.set(`${a.folder}/${a.filename}`, a));

    for (const folder of this.uploadFolders) {
      // Also copy uploads left by older deployments that used process.cwd().
      this.migrateLegacyUploads(folder);
      const folderPath = this.getUploadDir(folder);

      if (!fs.existsSync(folderPath)) continue;

      const files = fs.readdirSync(folderPath)
        .filter((file) => file !== '.gitkeep' && !file.startsWith('.'))
        .map((filename) => {
          const stats = fs.statSync(path.join(folderPath, filename));
          const asset = assetMap.get(`${folder}/${filename}`) || null;
          return this.formatMediaResponse(filename, asset, stats, folder);
        });

      allFiles.push(...files);
    }

    // Apply search filter if query exists
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      allFiles = allFiles.filter(file => 
        file.filename.toLowerCase().includes(lowerQuery) || 
        file.original_name?.toLowerCase().includes(lowerQuery)
      );
    }

    return allFiles.sort((a, b) => 
      new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
  }

  // async updateMediaAlt(targetFilename: string, altText: string) {
  //   const trimmedAltText = altText?.trim();

  //   if (!trimmedAltText) {
  //     throw new BadRequestException('Alt text is mandatory');
  //   }

  //   const uploadDir = this.ensureUploadDir();
  //   const targetPath = path.join(uploadDir, targetFilename);

  //   if (!fs.existsSync(targetPath)) {
  //     throw new NotFoundException('Image not found');
  //   }

  //   const fileStats = fs.statSync(targetPath);
  //   const asset = await this.upsertMediaAsset({
  //     filename: targetFilename,
  //     altText: trimmedAltText,
  //     originalName: targetFilename,
  //     mimeType: this.guessMimeType(targetFilename),
  //     sizeBytes: fileStats.size,
  //   });

  //   return {
  //     message: 'Alt text updated successfully.',
  //     media: this.formatMediaResponse(targetFilename, asset, fileStats),
  //   };
  // }

    async updateMediaAlt(targetFilename: string, altText: string, folder?: string) {
    const trimmedAltText = altText?.trim();

    if (!trimmedAltText) {
      throw new BadRequestException('Alt text is mandatory');
    }

    const safeFolder = this.resolveFolder(folder);
    const safeFilename = basename(targetFilename);
    const uploadDir = this.ensureUploadDir(safeFolder);
    const targetPath = path.join(uploadDir, safeFilename);

    if (!fs.existsSync(targetPath)) {
      throw new NotFoundException('Image not found');
    }

    const fileStats = fs.statSync(targetPath);
    const asset = await this.upsertMediaAsset({
      filename: safeFilename,
      folder: safeFolder,
      altText: trimmedAltText,
      originalName: safeFilename,
      mimeType: this.guessMimeType(safeFilename),
      sizeBytes: fileStats.size,
    });

    return {
      message: 'Alt text updated successfully.',
      media: this.formatMediaResponse(safeFilename, asset, fileStats, safeFolder),
    };
  }

  async updateMediaDraft(
  targetFilename: string,
  folder: string | undefined,
  isDraft: boolean,
) {
  if (typeof isDraft !== 'boolean') {
    throw new BadRequestException('is_draft must be a boolean value');
  }

  const safeFolder = this.resolveFolder(folder);
  const safeFilename = basename(targetFilename || '');

  if (
    !safeFilename ||
    safeFilename !== targetFilename ||
    safeFilename.startsWith('.')
  ) {
    throw new BadRequestException('Invalid media filename');
  }

  if (
    safeFolder === 'parent-child' &&
    safeFilename.toLowerCase() === 'default.png' &&
    isDraft
  ) {
    throw new BadRequestException(
      'The default placeholder image cannot be moved to Draft',
    );
  }

  const uploadDir = this.ensureUploadDir(safeFolder);
  const targetPath = path.resolve(uploadDir, safeFilename);

  if (!fs.existsSync(targetPath)) {
    throw new NotFoundException('Image not found');
  }

  const fileStats = fs.lstatSync(targetPath);

  if (!fileStats.isFile() || fileStats.isSymbolicLink()) {
    throw new BadRequestException('Invalid media file');
  }

  const existingAsset = await this.mediaAssetRepository.findOne({
    where: {
      filename: safeFilename,
      folder: safeFolder,
    },
  });
  if (existingAsset?.is_trashed) throw new BadRequestException('Restore this image from Trash before changing its publication status.');

  const asset = await this.upsertMediaAsset({
    filename: safeFilename,
    folder: safeFolder,
    altText: existingAsset?.alt_text ?? undefined,
    originalName: existingAsset?.original_name || safeFilename,
    mimeType: existingAsset?.mime_type || this.guessMimeType(safeFilename),
    sizeBytes: fileStats.size,
  });

  asset.is_draft = isDraft;

  const savedAsset = await this.mediaAssetRepository.save(asset);

  invalidateMediaDraftCache(safeFolder, safeFilename);

  return {
    message: isDraft
      ? 'Image moved to Draft successfully'
      : 'Image published successfully',

    media: this.formatMediaResponse(
      safeFilename,
      savedAsset,
      fileStats,
      safeFolder,
    ),
  };
}


  /** Bulk updates never move or rename files, preserving their public URLs. */
  async bulkMediaAction(body: any, user?: any) {
    const rawItems = Array.isArray(body?.items) ? body.items : [];
    if (!rawItems.length || rawItems.length > 500) throw new BadRequestException('Select between 1 and 500 media files.');
    const action = String(body?.action || '').trim().toLowerCase();
    if (!['publish','unpublish','trash','details'].includes(action)) throw new BadRequestException('Unsupported bulk action for media files.');
    if ((action === 'publish' || action === 'unpublish') && !canPublishCmsContent(user)) throw new ForbiddenException('You do not have permission to publish or unpublish media files.');
    if (action === 'trash') ensureCmsDeletePermission(user);

    const details = body?.details && typeof body.details === 'object' ? body.details : {};
    if (action === 'details') {
      const hasValue = ['alt_text','title','description'].some((key) => details[key] !== undefined && String(details[key]).trim() !== '');
      if (!hasValue) throw new BadRequestException('Enter at least one image field to update.');
      if (details.alt_text !== undefined && !String(details.alt_text).trim()) throw new BadRequestException('Alt text cannot be empty.');
      if (details.title !== undefined && String(details.title).length > 255) throw new BadRequestException('Image title must be 255 characters or less.');
      if (details.description !== undefined && String(details.description).length > 1000) throw new BadRequestException('Image description must be 1000 characters or less.');
    }

    const normalized = new Map<string, { filename: string; folder: string }>();
    for (const item of rawItems) {
      const folder = this.resolveFolder(item?.folder);
      const filename = String(item?.filename || '');
      if (!filename || basename(filename) !== filename || filename.startsWith('.') || filename.includes('\\') || filename.includes('\0')) throw new BadRequestException('One or more media filenames are invalid.');
      normalized.set(`${folder}/${filename}`, { folder, filename });
    }

    // Validate every file before writing anything, avoiding predictable partial batches.
    const validated: Array<{ folder: string; filename: string; stats: fs.Stats; existing: MediaAsset | null }> = [];
    for (const { folder, filename } of normalized.values()) {
      if ((action === 'trash' || action === 'unpublish') && folder === 'parent-child' && filename.toLowerCase() === 'default.png') {
        throw new BadRequestException('The default placeholder image cannot be moved to Trash or Draft.');
      }
      const targetPath = path.resolve(this.ensureUploadDir(folder), filename);
      if (!fs.existsSync(targetPath)) throw new NotFoundException(`Image ${filename} was not found in ${folder}.`);
      const stats = fs.lstatSync(targetPath);
      if (!stats.isFile() || stats.isSymbolicLink()) throw new BadRequestException(`Invalid media file: ${filename}.`);
      const existing = await this.mediaAssetRepository.findOne({ where: { filename, folder } });
      if (existing?.is_trashed && action !== 'trash') throw new BadRequestException(`Restore ${filename} from Trash before changing it.`);
      validated.push({ folder, filename, stats, existing });
    }

    const results: any[] = [];
    for (const { folder, filename, stats, existing } of validated) {
      if (action === 'trash') {
        const asset = await this.upsertMediaAsset({ filename, folder, altText: existing?.alt_text || this.createFallbackAltText(filename), originalName: existing?.original_name || filename, mimeType: existing?.mime_type || this.guessMimeType(filename), sizeBytes: stats.size });
        if (!asset.is_trashed) asset.draft_before_trash = Boolean(asset.is_draft);
        asset.is_trashed = true; asset.is_draft = true; asset.trashed_at = new Date(); asset.trashed_by = user?.username ?? null;
        const saved = await this.mediaAssetRepository.save(asset);
        invalidateMediaDraftCache(folder, filename);
        results.push(this.formatMediaResponse(filename, saved, stats, folder));
      } else if (action === 'publish' || action === 'unpublish') {
        const result = await this.updateMediaDraft(filename, folder, action === 'unpublish');
        results.push(result.media);
      } else {
        const asset = await this.upsertMediaAsset({
          filename, folder,
          altText: details.alt_text !== undefined ? String(details.alt_text).trim() : (existing?.alt_text || this.createFallbackAltText(filename)),
          originalName: existing?.original_name || filename,
          mimeType: existing?.mime_type || this.guessMimeType(filename), sizeBytes: stats.size,
          ...(details.title !== undefined && String(details.title).trim() !== '' ? { title: String(details.title).trim() } : {}),
          ...(details.description !== undefined && String(details.description).trim() !== '' ? { description: String(details.description).trim() } : {}),
        });
        invalidateMediaDraftCache(folder, filename);
        results.push(this.formatMediaResponse(filename, asset, stats, folder));
      }
    }
    return { message: action === 'trash' ? `${results.length} image(s) moved to Trash.` : action === 'details' ? `Details updated for ${results.length} image(s).` : `${results.length} image(s) ${action === 'publish' ? 'published' : 'unpublished'}.`, affected: results.length, items: results };
  }

getMediaPreviewFile(
  targetFilename: string,
  folder?: string,
) {
  const safeFolder = this.resolveFolder(folder);
  const safeFilename = basename(targetFilename || '');

  if (
    !safeFilename ||
    safeFilename !== targetFilename ||
    safeFilename.startsWith('.')
  ) {
    throw new BadRequestException('Invalid media filename');
  }

  const uploadDir = this.ensureUploadDir(safeFolder);
  const targetPath = path.resolve(uploadDir, safeFilename);

  if (!fs.existsSync(targetPath)) {
    throw new NotFoundException('Image not found');
  }

  const stats = fs.lstatSync(targetPath);

  if (!stats.isFile() || stats.isSymbolicLink()) {
    throw new BadRequestException('Invalid media file');
  }

  return {
    filePath: targetPath,
    mimeType: this.guessMimeType(safeFilename),
  };
}

  async updateMediaDetails(
  targetFilename: string,
  data: {
    folder?: string;
    alt_text: string;
    title?: string;
    description?: string;
  },
) {
  const folder = this.resolveFolder(data.folder);
  const filename = basename(targetFilename);

  const uploadDir = this.ensureUploadDir(folder);
  const targetPath = path.join(uploadDir, filename);

  if (!fs.existsSync(targetPath)) {
    throw new NotFoundException('Image not found');
  }

  if (!data.alt_text?.trim()) {
    throw new BadRequestException('Alt text is mandatory');
  }

  const stats = fs.statSync(targetPath);
  const existingAsset = await this.mediaAssetRepository.findOne({ where: { filename, folder } });
  if (existingAsset?.is_trashed) throw new BadRequestException('Restore this image from Trash before editing its details.');

  const asset = await this.upsertMediaAsset({
    filename,
    folder,
    altText: data.alt_text,
    title: data.title ?? '',
    description: data.description ?? '',
    originalName: filename,
    mimeType: this.guessMimeType(filename),
    sizeBytes: stats.size,
  });

  return {
    message: 'Image details updated successfully',
    media: this.formatMediaResponse(
      filename,
      asset,
      stats,
      folder,
    ),
  };
}

  async getAltMap() {
    const rows = await this.mediaAssetRepository.find({ select: ['filename', 'alt_text'] });
    return rows.reduce((map, r) => {
      if (r.alt_text) map[r.filename] = r.alt_text;
      return map;
    }, {} as Record<string, string>);
  }

  // --- Replace image without URL change ---
  // async replaceExistingImage(
  //   targetFilename: string,
  //   newFile: Express.Multer.File,
  //   altText?: string,
  // ) {
  //   const uploadDir = this.ensureUploadDir();
  //   const targetPath = path.join(uploadDir, targetFilename);
  //   const targetExtension = extname(targetFilename).toLowerCase();
  //   const newFileExtension = extname(newFile.originalname).toLowerCase();

  //   if (!fs.existsSync(targetPath)) {
  //     this.cleanupTempFile(newFile);
  //     throw new NotFoundException('Image not found');
  //   }

  //   if (targetExtension && newFileExtension && targetExtension !== newFileExtension) {
  //     this.cleanupTempFile(newFile);
  //     throw new BadRequestException(
  //       `Replacement image must use the same file format (${targetExtension}) to preserve the existing URL safely.`,
  //     );
  //   }

  //   fs.copyFileSync(newFile.path, targetPath);
  //   this.cleanupTempFile(newFile);

  //   const existingAsset = await this.mediaAssetRepository.findOne({
  //     where: {
  //       filename: targetFilename,
  //       folder: this.mediaFolder,
  //     },
  //   });
  //   const fileStats = fs.statSync(targetPath);
  //   const asset = await this.upsertMediaAsset({
  //     filename: targetFilename,
  //     altText:
  //       altText !== undefined
  //         ? altText
  //         : existingAsset?.alt_text || this.createFallbackAltText(targetFilename),
  //     originalName: newFile.originalname,
  //     mimeType: newFile.mimetype || this.guessMimeType(targetFilename),
  //     sizeBytes: fileStats.size,
  //   });

  //   return { 
  //     message: 'Image successfully replaced. Existing URL remains active.',
  //     media: this.formatMediaResponse(targetFilename, asset, fileStats),
  //   };
  // }

    async replaceExistingImage(
    targetFilename: string,
    newFile: Express.Multer.File,
    altText?: string,
    folder?: string,
  ) {
    const safeFolder = this.resolveFolder(folder);
    const safeFilename = basename(targetFilename);
    const uploadDir = this.ensureUploadDir(safeFolder);
    const targetPath = path.join(uploadDir, safeFilename);
    const targetExtension = extname(safeFilename).toLowerCase();
    const uploadedExtension = extname(newFile.filename || newFile.originalname).toLowerCase();
    const normalizeExtension = (extension: string) => extension === '.jpeg' ? '.jpg' : extension;
    const newFileExtension = normalizeExtension(uploadedExtension);

    if (!fs.existsSync(targetPath)) {
      this.cleanupTempFile(newFile);
      throw new NotFoundException('Image not found');
    }

    if (targetExtension && newFileExtension && normalizeExtension(targetExtension) !== newFileExtension) {
      this.cleanupTempFile(newFile);
      throw new BadRequestException(
        `Replacement image must use the same file format (${targetExtension}) to preserve the existing URL safely.`,
      );
    }

    fs.copyFileSync(newFile.path, targetPath);
    this.cleanupTempFile(newFile);

    const existingAsset = await this.mediaAssetRepository.findOne({
      where: { filename: safeFilename, folder: safeFolder },
    });
    const fileStats = fs.statSync(targetPath);
    const asset = await this.upsertMediaAsset({
      filename: safeFilename,
      folder: safeFolder,
      altText:
        altText !== undefined
          ? altText
          : existingAsset?.alt_text || this.createFallbackAltText(safeFilename),
      originalName: newFile.originalname,
      mimeType: this.guessMimeType(safeFilename),
      sizeBytes: fileStats.size,
      width: (newFile as any).imageWidth ?? undefined,
      height: (newFile as any).imageHeight ?? undefined,
    });

    return {
      message: 'Image successfully replaced. Existing URL remains active.',
      media: this.formatMediaResponse(safeFilename, asset, fileStats, safeFolder),
    };
  }
  
  async create(createCmsParentChildDto: CreateCmsParentChildDto): Promise<CmsParentChild> {
    const imagePath = createCmsParentChildDto.image ? basename(createCmsParentChildDto.image) : 'default.png';

    // const defaultImageCount = 
    //   createCmsParentChildDto.page_type === 'experience_center' || 
    //   createCmsParentChildDto.page_type === 'experience_center_gurugram' 
    //     ? 3 
    //     : 10;

        const THREE_IMAGE_TYPES = [
      'experience_center',
      'experience_center_gurugram',
      'experience_center_faridabad',
      'experience_center_noida_extension',
      'experience_center_new_delhi',
    ];

    const defaultImageCount = THREE_IMAGE_TYPES.includes(createCmsParentChildDto.page_type)
      ? 3
      : 10;

    const childImages = Array.from({ length: defaultImageCount }, () => ({ image: 'default.png' }));

    const createData = {
      page_type: createCmsParentChildDto.page_type,
      child_content: {
        title: createCmsParentChildDto.title,
        title_tag: createCmsParentChildDto.title_tag || "",
        description: createCmsParentChildDto.description,
        image: imagePath,
      },
      child_images: childImages, 
    };

    try {
      const result = await this.cmsParentChildRepository.save(createData);
      return result;
    } catch (error) {
      console.error('Error Saving Data:', error);
      throw error;
    }
  }

  findAll() {
    return this.cmsParentChildRepository.find();
  }

  async findById(id: number) {
    const parentChild = await this.cmsParentChildRepository.findOne({ where: { id } });
    if (!parentChild) {
      return null;
    }
    const baseUrl = `${process.env.BASE_URL}/uploads/parent-child/`;

    // const updatedChildContent = {
    //   title: parentChild.child_content.title,
    //   description: parentChild.child_content.description,
    //   image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
    // };

    const updatedChildContent = {
  ...parentChild.child_content,
  image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
};

    const updatedChildImages = parentChild.child_images.map(imageObj => ({
      ...imageObj,
      image: imageObj.image ? `${baseUrl}${imageObj.image}` : null,
    }));

    return {
      ...parentChild,
      child_content: updatedChildContent,
      child_images: updatedChildImages,
    };
  }

  async findAllByPageType(page_type: PageType) {
    const parentChildRecords = await this.cmsParentChildRepository.find({ where: { page_type }, order: { id: 'DESC' } });
    if (!parentChildRecords.length) {
      return [];
    }
    const baseUrl = `${process.env.BASE_URL}/uploads/parent-child/`;

    return parentChildRecords.map(parentChild => {
      const updatedChildContent = {
        ...parentChild.child_content,
        image: parentChild.child_content.image ? `${baseUrl}${parentChild.child_content.image}` : null,
      };

      const updatedChildImages = parentChild.child_images.map(imageObj => {
        const updatedImageObj = {};
        for (const key in imageObj) {
          if (imageObj.hasOwnProperty(key)) {
            // updatedImageObj[key] = imageObj[key] ? `${baseUrl}${imageObj[key]}` : null;
                        updatedImageObj[key] =
              key === 'image_alt'
                ? imageObj[key]
                : imageObj[key] ? `${baseUrl}${imageObj[key]}` : null;
          }
        }
        return updatedImageObj;
      });

      return {
        ...parentChild,
        child_content: updatedChildContent,
        child_images: updatedChildImages,
      };
    });
  }

  // async update(id: number, updateData: { title: string; description: string; image?: string })
  async update(id: number, updateData: Record<string, any>)
   {
    const existingRecord = await this.cmsParentChildRepository.findOne({ where: { id } });
    if (!existingRecord) {
      throw new Error('Record not found');
    }

    // const childContent = existingRecord.child_content;
    const childContent = { ...existingRecord.child_content };

    if (updateData.image) {
      // const imageName = basename(updateData.image); 
      // childContent.image = imageName;
      childContent.image = basename(updateData.image);
    }

    // childContent.title = updateData?.title;
    // childContent.description = updateData.description;
    for (const key of Object.keys(updateData)) {
    if (key === 'image' || key === 'childContentIndex') continue;
    if (updateData[key] !== undefined) {
      childContent[key] = updateData[key];
    }
  }

    existingRecord.child_content = childContent;

    await this.cmsParentChildRepository.save(existingRecord);
    return this.cmsParentChildRepository.findOne({ where: { id } });
  }

  async updateChildImage(id: number, childImageIndex: number, imagePath: string | null, imageAlt?: string) {
    const existingRecord = await this.cmsParentChildRepository.findOne({ where: { id } });
    if (!existingRecord) {
      throw new Error('Record not found');
    }

    if (childImageIndex < 0 || childImageIndex >= existingRecord.child_images.length) {
      throw new Error('Invalid child image index');
    }

    const childImages = existingRecord.child_images[childImageIndex];

    if (imagePath) {
      const imageName = basename(imagePath); 
      childImages.image = imageName;
    }
    if (imageAlt !== undefined) {
      childImages.image_alt = imageAlt;
    }

    existingRecord.child_images[childImageIndex] = childImages;

    await this.cmsParentChildRepository.save(existingRecord);
    return this.cmsParentChildRepository.findOne({ where: { id } });
  }

  remove(id: number) {
    return this.cmsParentChildRepository.delete(id);
  }
}

