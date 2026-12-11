// // import { Injectable, BadRequestException } from '@nestjs/common';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { Repository } from 'typeorm';
// // import sharp from 'sharp';
// // import * as fs from 'node:fs/promises';
// // import * as path from 'node:path';
// // import { randomUUID } from 'node:crypto';

// // import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

// // export type ImageOutputFormat = 'webp' | 'jpeg' | 'png' | 'avif';

// // @Injectable()
// // export class ImageOptimizationService {

// //   constructor(
// //     @InjectRepository(MediaAsset)
// //     private readonly mediaAssetRepository: Repository<MediaAsset>,
// //   ) {}

// //   private async saveMetadata(
// //     folder: string,
// //     filename: string,
// //     originalName: string,
// //     mimeType: string,
// //     size: number,
// //     width: number | null,
// //     height: number | null,
// //   ) {
// //     let asset = await this.mediaAssetRepository.findOne({
// //       where: { folder, filename },
// //     });

// //     if (!asset) {
// //       asset = this.mediaAssetRepository.create({
// //         folder,
// //         filename,
// //       });
// //     }

// //     asset.original_name = originalName;
// //     asset.mime_type = mimeType;
// //     asset.size_bytes = size;
// //     asset.width = width;
// //     asset.height = height;

// //     await this.mediaAssetRepository.save(asset);
// //   }

// //   async optimize(
// //     file: Express.Multer.File,
// //     options: {
// //       outputFormat?: ImageOutputFormat;
// //       saveMetadata?: boolean;
// //     } = {},
// //   ) {

// //     if (!file) return file;

// //     // Videos and non-image files are not modified.
// //     if (!file.mimetype?.startsWith('image/')) {
// //       return file;
// //     }

// //     if (!file.path) {
// //       throw new BadRequestException(
// //         'Image upload must use disk-based Multer storage.',
// //       );
// //     }

// //     const sourcePath = file.path;
// //     const inputBuffer = await fs.readFile(sourcePath);

// //     let metadata;

// //     try {
// //       metadata = await sharp(inputBuffer, {
// //         animated: true,
// //         limitInputPixels: 100_000_000,
// //       }).metadata();
// //     } catch {
// //       throw new BadRequestException('Invalid image file.');
// //     }

// //     if (!metadata.format) {
// //       throw new BadRequestException('Unsupported image format.');
// //     }

// //     const folder = path.basename(file.destination || path.dirname(sourcePath));

// //     // Preserve SVG as vector artwork instead of rasterising it.
// //     if (metadata.format === 'svg') {

// //       const width = metadata.width ?? null;
// //       const height = metadata.height ?? null;

// //       (file as any).imageWidth = width;
// //       (file as any).imageHeight = height;

// //       if (options.saveMetadata !== false) {
// //         await this.saveMetadata(
// //           folder,
// //           file.filename,
// //           file.originalname,
// //           file.mimetype,
// //           file.size,
// //           width,
// //           height,
// //         );
// //       }

// //       return file;
// //     }

// //     const allowedFormats = [
// //       'jpeg',
// //       'png',
// //       'webp',
// //       'gif',
// //       'tiff',
// //       'avif',
// //       'heif',
// //     ];

// //     if (!allowedFormats.includes(metadata.format)) {
// //       throw new BadRequestException('Unsupported image format.');
// //     }

// //     const outputFormat = options.outputFormat || 'webp';

// //     const extension = {
// //       webp: '.webp',
// //       jpeg: '.jpg',
// //       png: '.png',
// //       avif: '.avif',
// //     }[outputFormat];

// //     let image = sharp(inputBuffer, {
// //       animated: true,
// //       limitInputPixels: 100_000_000,
// //     })
// //       .rotate()
// //       .resize({
// //         width: 2000,
// //         withoutEnlargement: true,
// //       });

// //     switch (outputFormat) {
// //       case 'webp':
// //         image = image.webp({
// //           quality: 92,
// //           effort: 4,
// //         });
// //         break;

// //       case 'jpeg':
// //         image = image.jpeg({
// //           quality: 92,
// //           mozjpeg: true,
// //         });
// //         break;

// //       case 'png':
// //         image = image.png({
// //           compressionLevel: 9,
// //           effort: 6,
// //         });
// //         break;

// //       case 'avif':
// //         image = image.avif({
// //           quality: 85,
// //           effort: 4,
// //         });
// //         break;
// //     }

// //     const result = await image.toBuffer({
// //       resolveWithObject: true,
// //     });

// //     const directory = path.dirname(sourcePath);

// //     const originalFilename = path.basename(
// //       file.filename || sourcePath,
// //       path.extname(file.filename || sourcePath),
// //     );

// //     let filename = `${originalFilename}${extension}`;
// //     let outputPath = path.join(directory, filename);

// //     // Prevent overwriting another uploaded image.
// //     try {
// //       await fs.access(outputPath);

// //       if (outputPath !== sourcePath) {
// //         filename = `${originalFilename}-${randomUUID().slice(0, 8)}${extension}`;
// //         outputPath = path.join(directory, filename);
// //       }
// //     } catch {
// //       // Output filename is available.
// //     }

// //     const tempPath = `${outputPath}.${randomUUID()}.tmp`;

// //     await fs.writeFile(tempPath, result.data);
// //     await fs.rename(tempPath, outputPath);

// //     const width = result.info.width;
// //     const height = result.info.pageHeight ?? result.info.height;

// //     const mimeType = `image/${outputFormat}`;

// //     try {
// //       if (options.saveMetadata !== false) {
// //         await this.saveMetadata(
// //           folder,
// //           filename,
// //           file.originalname,
// //           mimeType,
// //           result.data.length,
// //           width,
// //           height,
// //         );
// //       }
// //     } catch (error) {
// //       if (outputPath !== sourcePath) {
// //         await fs.unlink(outputPath).catch(() => undefined);
// //       }
// //       throw error;
// //     }

// //     // Delete the original only after successful processing.
// //     if (sourcePath !== outputPath) {
// //       await fs.unlink(sourcePath);
// //     }

// //     // Update Multer's file object so existing controllers and
// //     // services automatically use the new WebP filename and path.
// //     file.filename = filename;
// //     file.path = outputPath;
// //     file.destination = directory;
// //     file.mimetype = mimeType;
// //     file.size = result.data.length;

// //     (file as any).imageWidth = width;
// //     (file as any).imageHeight = height;

// //     return file;
// //   }
// // }



// // import { Injectable, BadRequestException } from '@nestjs/common';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { Repository } from 'typeorm';
// // import sharp from 'sharp';
// // import * as fs from 'node:fs/promises';
// // import * as path from 'node:path';
// // import { randomUUID } from 'node:crypto';

// // import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

// // export type ImageOutputFormat = 'webp' | 'jpeg' | 'png' | 'avif';

// // @Injectable()
// // export class ImageOptimizationService {

// //   constructor(
// //     @InjectRepository(MediaAsset)
// //     private readonly mediaAssetRepository: Repository<MediaAsset>,
// //   ) {}

// //   private async saveMetadata(
// //     folder: string,
// //     filename: string,
// //     originalName: string,
// //     mimeType: string,
// //     size: number,
// //     width: number | null,
// //     height: number | null,
// //   ) {
// //     let asset = await this.mediaAssetRepository.findOne({
// //       where: { folder, filename },
// //     });

// //     if (!asset) {
// //       asset = this.mediaAssetRepository.create({
// //         folder,
// //         filename,
// //       });
// //     }

// //     asset.original_name = originalName;
// //     asset.mime_type = mimeType;
// //     asset.size_bytes = size;
// //     asset.width = width;
// //     asset.height = height;

// //     await this.mediaAssetRepository.save(asset);
// //   }

// //   async optimize(
// //     file: Express.Multer.File,
// //     options: {
// //       outputFormat?: ImageOutputFormat;
// //       saveMetadata?: boolean;
// //     } = {},
// //   ) {

// //     if (!file) return file;

// //     // Videos and non-image files are not modified.
// //     if (!file.mimetype?.startsWith('image/')) {
// //       return file;
// //     }

// //     if (!file.path) {
// //       throw new BadRequestException(
// //         'Image upload must use disk-based Multer storage.',
// //       );
// //     }

// //     const sourcePath = file.path;
// //     const inputBuffer = await fs.readFile(sourcePath);

// //     let metadata;

// //     try {
// //       metadata = await sharp(inputBuffer, {
// //         animated: true,
// //         limitInputPixels: 100_000_000,
// //       }).metadata();
// //     } catch {
// //       throw new BadRequestException('Invalid image file.');
// //     }

// //     if (!metadata.format) {
// //       throw new BadRequestException('Unsupported image format.');
// //     }

// //     const folder = path.basename(file.destination || path.dirname(sourcePath));

// //     // Preserve SVG as vector artwork instead of rasterising it.
// //     if (metadata.format === 'svg') {

// //       const width = metadata.width ?? null;
// //       const height = metadata.height ?? null;

// //       (file as any).imageWidth = width;
// //       (file as any).imageHeight = height;

// //       if (options.saveMetadata !== false) {
// //         await this.saveMetadata(
// //           folder,
// //           file.filename,
// //           file.originalname,
// //           file.mimetype,
// //           file.size,
// //           width,
// //           height,
// //         );
// //       }

// //       return file;
// //     }

// //     const allowedFormats = [
// //       'jpeg',
// //       'png',
// //       'webp',
// //       'gif',
// //       'tiff',
// //       'avif',
// //       'heif',
// //     ];

// //     if (!allowedFormats.includes(metadata.format)) {
// //       throw new BadRequestException('Unsupported image format.');
// //     }

// //     const outputFormat = options.outputFormat || 'webp';

// //     const extension = {
// //       webp: '.webp',
// //       jpeg: '.jpg',
// //       png: '.png',
// //       avif: '.avif',
// //     }[outputFormat];

// //     let image = sharp(inputBuffer, {
// //       animated: true,
// //       limitInputPixels: 100_000_000,
// //     })
// //       .rotate()
// //       .resize({
// //         width: 2000,
// //         withoutEnlargement: true,
// //       });

// //     switch (outputFormat) {
// //       case 'webp':
// //         image = image.webp({
// //           quality: 92,
// //           effort: 4,
// //         });
// //         break;

// //       case 'jpeg':
// //         image = image.jpeg({
// //           quality: 92,
// //           mozjpeg: true,
// //         });
// //         break;

// //       case 'png':
// //         image = image.png({
// //           compressionLevel: 9,
// //           effort: 6,
// //         });
// //         break;

// //       case 'avif':
// //         image = image.avif({
// //           quality: 85,
// //           effort: 4,
// //         });
// //         break;
// //     }

// //     const result = await image.toBuffer({
// //       resolveWithObject: true,
// //     });

// //     const directory = path.dirname(sourcePath);

// //     const originalFilename = path.basename(
// //       file.filename || sourcePath,
// //       path.extname(file.filename || sourcePath),
// //     );

// //     let filename = `${originalFilename}${extension}`;
// //     let outputPath = path.join(directory, filename);

// //     // Prevent overwriting another uploaded image.
// //     try {
// //       await fs.access(outputPath);

// //       if (outputPath !== sourcePath) {
// //         filename = `${originalFilename}-${randomUUID().slice(0, 8)}${extension}`;
// //         outputPath = path.join(directory, filename);
// //       }
// //     } catch {
// //       // Output filename is available.
// //     }

// //     const tempPath = `${outputPath}.${randomUUID()}.tmp`;

// //     await fs.writeFile(tempPath, result.data);
// //     await fs.rename(tempPath, outputPath);

// //     const width = result.info.width;
// //     const height = result.info.pageHeight ?? result.info.height;

// //     const mimeType = `image/${outputFormat}`;

// //     try {
// //       if (options.saveMetadata !== false) {
// //         await this.saveMetadata(
// //           folder,
// //           filename,
// //           file.originalname,
// //           mimeType,
// //           result.data.length,
// //           width,
// //           height,
// //         );
// //       }
// //     } catch (error) {
// //       if (outputPath !== sourcePath) {
// //         await fs.unlink(outputPath).catch(() => undefined);
// //       }
// //       throw error;
// //     }

// //     // Delete the original only after successful processing.
// //     if (sourcePath !== outputPath) {
// //       await fs.unlink(sourcePath);
// //     }

// //     // Update Multer's file object so existing controllers and
// //     // services automatically use the new WebP filename and path.
// //     file.filename = filename;
// //     file.path = outputPath;
// //     file.destination = directory;
// //     file.mimetype = mimeType;
// //     file.size = result.data.length;

// //     (file as any).imageWidth = width;
// //     (file as any).imageHeight = height;

// //     return file;
// //   }
// // }



// // import { Injectable, BadRequestException } from '@nestjs/common';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { Repository } from 'typeorm';
// // import sharp from 'sharp';
// // import * as fs from 'node:fs/promises';
// // import * as path from 'node:path';
// // import { randomUUID } from 'node:crypto';

// // import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

// // export type ImageOutputFormat = 'webp' | 'jpeg' | 'png' | 'avif';

// // @Injectable()
// // export class ImageOptimizationService {

// //   constructor(
// //     @InjectRepository(MediaAsset)
// //     private readonly mediaAssetRepository: Repository<MediaAsset>,
// //   ) {}

// //   private async saveMetadata(
// //     folder: string,
// //     filename: string,
// //     originalName: string,
// //     mimeType: string,
// //     size: number,
// //     width: number | null,
// //     height: number | null,
// //   ) {
// //     let asset = await this.mediaAssetRepository.findOne({
// //       where: { folder, filename },
// //     });

// //     if (!asset) {
// //       asset = this.mediaAssetRepository.create({
// //         folder,
// //         filename,
// //       });
// //     }

// //     asset.original_name = originalName;
// //     asset.mime_type = mimeType;
// //     asset.size_bytes = size;
// //     asset.width = width;
// //     asset.height = height;

// //     await this.mediaAssetRepository.save(asset);
// //   }

// //   async optimize(
// //     file: Express.Multer.File,
// //     options: {
// //       outputFormat?: ImageOutputFormat;
// //       saveMetadata?: boolean;
// //     } = {},
// //   ) {

// //     if (!file) return file;

// //     // Videos and non-image files are not modified.
// //     if (!file.mimetype?.startsWith('image/')) {
// //       return file;
// //     }

// //     if (!file.path) {
// //       throw new BadRequestException(
// //         'Image upload must use disk-based Multer storage.',
// //       );
// //     }

// //     const sourcePath = file.path;
// //     const inputBuffer = await fs.readFile(sourcePath);

// //     let metadata;

// //     try {
// //       metadata = await sharp(inputBuffer, {
// //         animated: true,
// //         limitInputPixels: 100_000_000,
// //       }).metadata();
// //     } catch {
// //       throw new BadRequestException('Invalid image file.');
// //     }

// //     if (!metadata.format) {
// //       throw new BadRequestException('Unsupported image format.');
// //     }

// //     const folder = path.basename(file.destination || path.dirname(sourcePath));

// //     // Preserve SVG as vector artwork instead of rasterising it.
// //     if (metadata.format === 'svg') {

// //       const width = metadata.width ?? null;
// //       const height = metadata.height ?? null;

// //       (file as any).imageWidth = width;
// //       (file as any).imageHeight = height;

// //       if (options.saveMetadata !== false) {
// //         await this.saveMetadata(
// //           folder,
// //           file.filename,
// //           file.originalname,
// //           file.mimetype,
// //           file.size,
// //           width,
// //           height,
// //         );
// //       }

// //       return file;
// //     }

// //     const allowedFormats = [
// //       'jpeg',
// //       'png',
// //       'webp',
// //       'gif',
// //       'tiff',
// //       'avif',
// //       'heif',
// //     ];

// //     if (!allowedFormats.includes(metadata.format)) {
// //       throw new BadRequestException('Unsupported image format.');
// //     }

// //     const outputFormat = options.outputFormat || 'webp';

// //     const extension = {
// //       webp: '.webp',
// //       jpeg: '.jpg',
// //       png: '.png',
// //       avif: '.avif',
// //     }[outputFormat];

// //     let image = sharp(inputBuffer, {
// //       animated: true,
// //       limitInputPixels: 100_000_000,
// //     })
// //       .rotate()
// //       .resize({
// //         width: 2000,
// //         withoutEnlargement: true,
// //       });

// //     switch (outputFormat) {
// //       case 'webp':
// //         image = image.webp({
// //           quality: 92,
// //           effort: 4,
// //         });
// //         break;

// //       case 'jpeg':
// //         image = image.jpeg({
// //           quality: 92,
// //           mozjpeg: true,
// //         });
// //         break;

// //       case 'png':
// //         image = image.png({
// //           compressionLevel: 9,
// //           effort: 6,
// //         });
// //         break;

// //       case 'avif':
// //         image = image.avif({
// //           quality: 85,
// //           effort: 4,
// //         });
// //         break;
// //     }

// //     const result = await image.toBuffer({
// //       resolveWithObject: true,
// //     });

// //     const directory = path.dirname(sourcePath);

// //     const originalFilename = path.basename(
// //       file.filename || sourcePath,
// //       path.extname(file.filename || sourcePath),
// //     );

// //     let filename = `${originalFilename}${extension}`;
// //     let outputPath = path.join(directory, filename);

// //     // Prevent overwriting another uploaded image.
// //     try {
// //       await fs.access(outputPath);

// //       if (outputPath !== sourcePath) {
// //         filename = `${originalFilename}-${randomUUID().slice(0, 8)}${extension}`;
// //         outputPath = path.join(directory, filename);
// //       }
// //     } catch {
// //       // Output filename is available.
// //     }

// //     const tempPath = `${outputPath}.${randomUUID()}.tmp`;

// //     await fs.writeFile(tempPath, result.data);
// //     await fs.rename(tempPath, outputPath);

// //     const width = result.info.width;
// //     const height = result.info.pageHeight ?? result.info.height;

// //     const mimeType = `image/${outputFormat}`;

// //     try {
// //       if (options.saveMetadata !== false) {
// //         await this.saveMetadata(
// //           folder,
// //           filename,
// //           file.originalname,
// //           mimeType,
// //           result.data.length,
// //           width,
// //           height,
// //         );
// //       }
// //     } catch (error) {
// //       if (outputPath !== sourcePath) {
// //         await fs.unlink(outputPath).catch(() => undefined);
// //       }
// //       throw error;
// //     }

// //     // Delete the original only after successful processing.
// //     if (sourcePath !== outputPath) {
// //       await fs.unlink(sourcePath);
// //     }

// //     // Update Multer's file object so existing controllers and
// //     // services automatically use the new WebP filename and path.
// //     file.filename = filename;
// //     file.path = outputPath;
// //     file.destination = directory;
// //     file.mimetype = mimeType;
// //     file.size = result.data.length;

// //     (file as any).imageWidth = width;
// //     (file as any).imageHeight = height;

// //     return file;
// //   }
// // }



// import { Injectable, BadRequestException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import sharp from 'sharp';
// import * as fs from 'node:fs/promises';
// import * as path from 'node:path';
// import { randomUUID } from 'node:crypto';

// import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

// export type ImageOutputFormat = 'webp' | 'jpeg' | 'png' | 'avif';

// /** Real format from the file's first bytes - the file name / MIME type can lie. */
// function sniffImageFormat(buf: Buffer): string | null {
//   if (!buf || buf.length < 12) return null;
//   if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
//   if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpeg';
//   if (buf.readUInt32BE(0) === 0x89504e47) return 'png';
//   if (buf.toString('ascii', 0, 3) === 'GIF') return 'gif';
//   if (buf.toString('ascii', 4, 8) === 'ftyp') {
//     return /avif|avis/.test(buf.toString('ascii', 8, 12)) ? 'avif' : 'heic';
//   }
//   if (/^\s*<(\?xml|svg)/i.test(buf.toString('utf8', 0, 200))) return 'svg';
//   return null;
// }

// /**
//  * Many online converters write a wrong RIFF length into the WebP header.
//  * Browsers ignore it, but libwebp (sharp) rejects the file as "corrupt header".
//  * Returns a copy with the length corrected, or null when nothing needs fixing.
//  */
// function repairWebpRiffSize(buf: Buffer): Buffer | null {
//   if (sniffImageFormat(buf) !== 'webp') return null;
//   const expected = buf.length - 8;
//   if (buf.readUInt32LE(4) === expected) return null;
//   const fixed = Buffer.from(buf);
//   fixed.writeUInt32LE(expected, 4);
//   return fixed;
// }

// /** Width/height straight from the WebP header (used when sharp cannot decode it). */
// function readWebpSize(buf: Buffer): { width: number; height: number } | null {
//   try {
//     const chunk = buf.toString('ascii', 12, 16);
//     if (chunk === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
//     if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
//     if (chunk === 'VP8L') {
//       const bits = buf.readUInt32LE(21);
//       return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
//     }
//   } catch {
//     /* fall through */
//   }
//   return null;
// }

// @Injectable()
// export class ImageOptimizationService {

//   constructor(
//     @InjectRepository(MediaAsset)
//     private readonly mediaAssetRepository: Repository<MediaAsset>,
//   ) {}

//   private async saveMetadata(
//     folder: string,
//     filename: string,
//     originalName: string,
//     mimeType: string,
//     size: number,
//     width: number | null,
//     height: number | null,
//   ) {
//     let asset = await this.mediaAssetRepository.findOne({
//       where: { folder, filename },
//     });

//     if (!asset) {
//       asset = this.mediaAssetRepository.create({
//         folder,
//         filename,
//       });
//     }

//     asset.original_name = originalName;
//     asset.mime_type = mimeType;
//     asset.size_bytes = size;
//     asset.width = width;
//     asset.height = height;

//     await this.mediaAssetRepository.save(asset);
//   }

//   async optimize(
//     file: Express.Multer.File,
//     options: {
//       outputFormat?: ImageOutputFormat;
//       saveMetadata?: boolean;
//     } = {},
//   ) {

//     if (!file) return file;

//     // Videos and non-image files are not modified.
//     if (!file.mimetype?.startsWith('image/')) {
//       return file;
//     }

//     if (!file.path) {
//       throw new BadRequestException(
//         'Image upload must use disk-based Multer storage.',
//       );
//     }

//     const sourcePath = file.path;
//     let inputBuffer: Buffer = await fs.readFile(sourcePath);

//     // A 0-byte upload can never be decoded; say so instead of a vague "Invalid image file."
//     if (inputBuffer.length === 0) {
//       throw new BadRequestException(
//         'The uploaded image is empty (0 bytes). Please select the file again.',
//       );
//     }

//     const folder = path.basename(file.destination || path.dirname(sourcePath));
//     const realFormat = sniffImageFormat(inputBuffer);

//     // Type taken from sharp's own metadata() return - works with every sharp/@types version.
//     let metadata: Awaited<ReturnType<ReturnType<typeof sharp>['metadata']>> | undefined;
//     let animated = true;

//     const readMetadata = async (buffer: Buffer) => {
//       try {
//         animated = true;
//         return await sharp(buffer, { animated: true, limitInputPixels: 100_000_000 }).metadata();
//       } catch {
//         animated = false;
//         return await sharp(buffer, { limitInputPixels: 100_000_000 }).metadata();
//       }
//     };

//     try {
//       metadata = await readMetadata(inputBuffer);
//     } catch (error) {
//       // 1) WebP with a wrong RIFF length (common from online converters): fix the header and retry.
//       const repaired = repairWebpRiffSize(inputBuffer);
//       if (repaired) {
//         try {
//           metadata = await readMetadata(repaired);
//           inputBuffer = repaired;
//         } catch {
//           /* still unreadable - handled below */
//         }
//       }

//       if (!metadata) {
//         console.error('[ImageOptimization] Could not read image', {
//           originalName: file.originalname,
//           mimetype: file.mimetype,
//           realFormat,
//           bytes: inputBuffer.length,
//           reason: (error as Error)?.message,
//         });

//         // 2) Genuine WebP that libvips still can't decode: keep it as uploaded
//         //    (already WebP and size-checked by the CMS) instead of rejecting it.
//         if (realFormat === 'webp') {
//           return this.keepOriginalWebp(file, inputBuffer, folder, options);
//         }

//         // 3) Renamed file (e.g. HEIC/JPEG saved as .webp): say so clearly.
//         if (realFormat && file.mimetype !== `image/${realFormat}`) {
//           throw new BadRequestException(
//             `"${file.originalname}" is not a real ${String(file.mimetype).replace('image/', '').toUpperCase()} file - it is actually ${realFormat.toUpperCase()}. Convert it to WebP properly and upload again.`,
//           );
//         }
//         throw new BadRequestException('Invalid image file.');
//       }
//     }

//     if (!metadata.format) {
//       throw new BadRequestException('Unsupported image format.');
//     }


//     // Preserve SVG as vector artwork instead of rasterising it.
//     if (metadata.format === 'svg') {

//       const width = metadata.width ?? null;
//       const height = metadata.height ?? null;

//       (file as any).imageWidth = width;
//       (file as any).imageHeight = height;

//       if (options.saveMetadata !== false) {
//         await this.saveMetadata(
//           folder,
//           file.filename,
//           file.originalname,
//           file.mimetype,
//           file.size,
//           width,
//           height,
//         );
//       }

//       return file;
//     }

//     const allowedFormats = [
//       'jpeg',
//       'png',
//       'webp',
//       'gif',
//       'tiff',
//       'avif',
//       'heif',
//     ];

//     if (!allowedFormats.includes(metadata.format)) {
//       throw new BadRequestException('Unsupported image format.');
//     }

//     const outputFormat = options.outputFormat || 'webp';

//     const extension = {
//       webp: '.webp',
//       jpeg: '.jpg',
//       png: '.png',
//       avif: '.avif',
//     }[outputFormat];

//     let image = sharp(inputBuffer, {
//       animated,
//       limitInputPixels: 100_000_000,
//     })
//       .rotate()
//       .resize({
//         width: 2000,
//         withoutEnlargement: true,
//       });

//     switch (outputFormat) {
//       case 'webp':
//         image = image.webp({
//           quality: 92,
//           effort: 4,
//         });
//         break;

//       case 'jpeg':
//         image = image.jpeg({
//           quality: 92,
//           mozjpeg: true,
//         });
//         break;

//       case 'png':
//         image = image.png({
//           compressionLevel: 9,
//           effort: 6,
//         });
//         break;

//       case 'avif':
//         image = image.avif({
//           quality: 85,
//           effort: 4,
//         });
//         break;
//     }

//     let result: { data: Buffer; info: { width: number; height: number; pageHeight?: number; [key: string]: any } };
//     try {
//       result = await image.toBuffer({
//         resolveWithObject: true,
//       });
//     } catch (error) {
//       // Header was readable but the pixel data was not - same WebP fallback as above.
//       if (realFormat === 'webp') {
//         console.error('[ImageOptimization] Could not re-encode WebP, keeping original', {
//           originalName: file.originalname,
//           reason: (error as Error)?.message,
//         });
//         return this.keepOriginalWebp(file, inputBuffer, folder, options);
//       }
//       throw new BadRequestException('Invalid image file.');
//     }

//     const directory = path.dirname(sourcePath);

//     const originalFilename = path.basename(
//       file.filename || sourcePath,
//       path.extname(file.filename || sourcePath),
//     );

//     let filename = `${originalFilename}${extension}`;
//     let outputPath = path.join(directory, filename);

//     // Prevent overwriting another uploaded image.
//     try {
//       await fs.access(outputPath);

//       if (outputPath !== sourcePath) {
//         filename = `${originalFilename}-${randomUUID().slice(0, 8)}${extension}`;
//         outputPath = path.join(directory, filename);
//       }
//     } catch {
//       // Output filename is available.
//     }

//     const tempPath = `${outputPath}.${randomUUID()}.tmp`;

//     await fs.writeFile(tempPath, result.data);
//     await fs.rename(tempPath, outputPath);

//     const width = result.info.width;
//     const height = result.info.pageHeight ?? result.info.height;

//     const mimeType = `image/${outputFormat}`;

//     try {
//       if (options.saveMetadata !== false) {
//         await this.saveMetadata(
//           folder,
//           filename,
//           file.originalname,
//           mimeType,
//           result.data.length,
//           width,
//           height,
//         );
//       }
//     } catch (error) {
//       if (outputPath !== sourcePath) {
//         await fs.unlink(outputPath).catch(() => undefined);
//       }
//       throw error;
//     }

//     // Delete the original only after successful processing.
//     if (sourcePath !== outputPath) {
//       await fs.unlink(sourcePath);
//     }

//     // Update Multer's file object so existing controllers and
//     // services automatically use the new WebP filename and path.
//     file.filename = filename;
//     file.path = outputPath;
//     file.destination = directory;
//     file.mimetype = mimeType;
//     file.size = result.data.length;

//     (file as any).imageWidth = width;
//     (file as any).imageHeight = height;

//     return file;
//   }

//   /** Keeps an already-WebP upload as uploaded (with the repaired header if it needed one). */
//   private async keepOriginalWebp(
//     file: Express.Multer.File,
//     buffer: Buffer,
//     folder: string,
//     options: { saveMetadata?: boolean },
//   ) {
//     const directory = path.dirname(file.path);
//     const base = path.basename(file.filename || file.path, path.extname(file.filename || file.path));
//     let filename = `${base}.webp`;
//     let outputPath = path.join(directory, filename);

//     if (outputPath !== file.path) {
//       try {
//         await fs.access(outputPath);
//         filename = `${base}-${randomUUID().slice(0, 8)}.webp`;
//         outputPath = path.join(directory, filename);
//       } catch {
//         /* name is free */
//       }
//     }

//     await fs.writeFile(outputPath, buffer);
//     if (outputPath !== file.path) {
//       await fs.unlink(file.path).catch(() => undefined);
//     }

//     const size = readWebpSize(buffer);
//     file.filename = filename;
//     file.path = outputPath;
//     file.destination = directory;
//     file.mimetype = 'image/webp';
//     file.size = buffer.length;
//     (file as any).imageWidth = size?.width ?? null;
//     (file as any).imageHeight = size?.height ?? null;

//     if (options.saveMetadata !== false) {
//       await this.saveMetadata(
//         folder,
//         filename,
//         file.originalname,
//         'image/webp',
//         buffer.length,
//         size?.width ?? null,
//         size?.height ?? null,
//       );
//     }

//     return file;
//   }
// }




// import { Injectable, BadRequestException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import sharp from 'sharp';
// import * as fs from 'node:fs/promises';
// import * as path from 'node:path';
// import { randomUUID } from 'node:crypto';

// import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

// export type ImageOutputFormat = 'webp' | 'jpeg' | 'png' | 'avif';

// @Injectable()
// export class ImageOptimizationService {

//   constructor(
//     @InjectRepository(MediaAsset)
//     private readonly mediaAssetRepository: Repository<MediaAsset>,
//   ) {}

//   private async saveMetadata(
//     folder: string,
//     filename: string,
//     originalName: string,
//     mimeType: string,
//     size: number,
//     width: number | null,
//     height: number | null,
//   ) {
//     let asset = await this.mediaAssetRepository.findOne({
//       where: { folder, filename },
//     });

//     if (!asset) {
//       asset = this.mediaAssetRepository.create({
//         folder,
//         filename,
//       });
//     }

//     asset.original_name = originalName;
//     asset.mime_type = mimeType;
//     asset.size_bytes = size;
//     asset.width = width;
//     asset.height = height;

//     await this.mediaAssetRepository.save(asset);
//   }

//   async optimize(
//     file: Express.Multer.File,
//     options: {
//       outputFormat?: ImageOutputFormat;
//       saveMetadata?: boolean;
//     } = {},
//   ) {

//     if (!file) return file;

//     // Videos and non-image files are not modified.
//     if (!file.mimetype?.startsWith('image/')) {
//       return file;
//     }

//     if (!file.path) {
//       throw new BadRequestException(
//         'Image upload must use disk-based Multer storage.',
//       );
//     }

//     const sourcePath = file.path;
//     const inputBuffer = await fs.readFile(sourcePath);

//     let metadata;

//     try {
//       metadata = await sharp(inputBuffer, {
//         animated: true,
//         limitInputPixels: 100_000_000,
//       }).metadata();
//     } catch {
//       throw new BadRequestException('Invalid image file.');
//     }

//     if (!metadata.format) {
//       throw new BadRequestException('Unsupported image format.');
//     }

//     const folder = path.basename(file.destination || path.dirname(sourcePath));

//     // Preserve SVG as vector artwork instead of rasterising it.
//     if (metadata.format === 'svg') {

//       const width = metadata.width ?? null;
//       const height = metadata.height ?? null;

//       (file as any).imageWidth = width;
//       (file as any).imageHeight = height;

//       if (options.saveMetadata !== false) {
//         await this.saveMetadata(
//           folder,
//           file.filename,
//           file.originalname,
//           file.mimetype,
//           file.size,
//           width,
//           height,
//         );
//       }

//       return file;
//     }

//     const allowedFormats = [
//       'jpeg',
//       'png',
//       'webp',
//       'gif',
//       'tiff',
//       'avif',
//       'heif',
//     ];

//     if (!allowedFormats.includes(metadata.format)) {
//       throw new BadRequestException('Unsupported image format.');
//     }

//     const outputFormat = options.outputFormat || 'webp';

//     const extension = {
//       webp: '.webp',
//       jpeg: '.jpg',
//       png: '.png',
//       avif: '.avif',
//     }[outputFormat];

//     let image = sharp(inputBuffer, {
//       animated: true,
//       limitInputPixels: 100_000_000,
//     })
//       .rotate()
//       .resize({
//         width: 2000,
//         withoutEnlargement: true,
//       });

//     switch (outputFormat) {
//       case 'webp':
//         image = image.webp({
//           quality: 92,
//           effort: 4,
//         });
//         break;

//       case 'jpeg':
//         image = image.jpeg({
//           quality: 92,
//           mozjpeg: true,
//         });
//         break;

//       case 'png':
//         image = image.png({
//           compressionLevel: 9,
//           effort: 6,
//         });
//         break;

//       case 'avif':
//         image = image.avif({
//           quality: 85,
//           effort: 4,
//         });
//         break;
//     }

//     const result = await image.toBuffer({
//       resolveWithObject: true,
//     });

//     const directory = path.dirname(sourcePath);

//     const originalFilename = path.basename(
//       file.filename || sourcePath,
//       path.extname(file.filename || sourcePath),
//     );

//     let filename = `${originalFilename}${extension}`;
//     let outputPath = path.join(directory, filename);

//     // Prevent overwriting another uploaded image.
//     try {
//       await fs.access(outputPath);

//       if (outputPath !== sourcePath) {
//         filename = `${originalFilename}-${randomUUID().slice(0, 8)}${extension}`;
//         outputPath = path.join(directory, filename);
//       }
//     } catch {
//       // Output filename is available.
//     }

//     const tempPath = `${outputPath}.${randomUUID()}.tmp`;

//     await fs.writeFile(tempPath, result.data);
//     await fs.rename(tempPath, outputPath);

//     const width = result.info.width;
//     const height = result.info.pageHeight ?? result.info.height;

//     const mimeType = `image/${outputFormat}`;

//     try {
//       if (options.saveMetadata !== false) {
//         await this.saveMetadata(
//           folder,
//           filename,
//           file.originalname,
//           mimeType,
//           result.data.length,
//           width,
//           height,
//         );
//       }
//     } catch (error) {
//       if (outputPath !== sourcePath) {
//         await fs.unlink(outputPath).catch(() => undefined);
//       }
//       throw error;
//     }

//     // Delete the original only after successful processing.
//     if (sourcePath !== outputPath) {
//       await fs.unlink(sourcePath);
//     }

//     // Update Multer's file object so existing controllers and
//     // services automatically use the new WebP filename and path.
//     file.filename = filename;
//     file.path = outputPath;
//     file.destination = directory;
//     file.mimetype = mimeType;
//     file.size = result.data.length;

//     (file as any).imageWidth = width;
//     (file as any).imageHeight = height;

//     return file;
//   }
// }



// import { Injectable, BadRequestException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import sharp from 'sharp';
// import * as fs from 'node:fs/promises';
// import * as path from 'node:path';
// import { randomUUID } from 'node:crypto';

// import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

// export type ImageOutputFormat = 'webp' | 'jpeg' | 'png' | 'avif';

// @Injectable()
// export class ImageOptimizationService {

//   constructor(
//     @InjectRepository(MediaAsset)
//     private readonly mediaAssetRepository: Repository<MediaAsset>,
//   ) {}

//   private async saveMetadata(
//     folder: string,
//     filename: string,
//     originalName: string,
//     mimeType: string,
//     size: number,
//     width: number | null,
//     height: number | null,
//   ) {
//     let asset = await this.mediaAssetRepository.findOne({
//       where: { folder, filename },
//     });

//     if (!asset) {
//       asset = this.mediaAssetRepository.create({
//         folder,
//         filename,
//       });
//     }

//     asset.original_name = originalName;
//     asset.mime_type = mimeType;
//     asset.size_bytes = size;
//     asset.width = width;
//     asset.height = height;

//     await this.mediaAssetRepository.save(asset);
//   }

//   async optimize(
//     file: Express.Multer.File,
//     options: {
//       outputFormat?: ImageOutputFormat;
//       saveMetadata?: boolean;
//     } = {},
//   ) {

//     if (!file) return file;

//     // Videos and non-image files are not modified.
//     if (!file.mimetype?.startsWith('image/')) {
//       return file;
//     }

//     if (!file.path) {
//       throw new BadRequestException(
//         'Image upload must use disk-based Multer storage.',
//       );
//     }

//     const sourcePath = file.path;
//     const inputBuffer = await fs.readFile(sourcePath);

//     let metadata;

//     try {
//       metadata = await sharp(inputBuffer, {
//         animated: true,
//         limitInputPixels: 100_000_000,
//       }).metadata();
//     } catch {
//       throw new BadRequestException('Invalid image file.');
//     }

//     if (!metadata.format) {
//       throw new BadRequestException('Unsupported image format.');
//     }

//     const folder = path.basename(file.destination || path.dirname(sourcePath));

//     // Preserve SVG as vector artwork instead of rasterising it.
//     if (metadata.format === 'svg') {

//       const width = metadata.width ?? null;
//       const height = metadata.height ?? null;

//       (file as any).imageWidth = width;
//       (file as any).imageHeight = height;

//       if (options.saveMetadata !== false) {
//         await this.saveMetadata(
//           folder,
//           file.filename,
//           file.originalname,
//           file.mimetype,
//           file.size,
//           width,
//           height,
//         );
//       }

//       return file;
//     }

//     const allowedFormats = [
//       'jpeg',
//       'png',
//       'webp',
//       'gif',
//       'tiff',
//       'avif',
//       'heif',
//     ];

//     if (!allowedFormats.includes(metadata.format)) {
//       throw new BadRequestException('Unsupported image format.');
//     }

//     const outputFormat = options.outputFormat || 'webp';

//     const extension = {
//       webp: '.webp',
//       jpeg: '.jpg',
//       png: '.png',
//       avif: '.avif',
//     }[outputFormat];

//     let image = sharp(inputBuffer, {
//       animated: true,
//       limitInputPixels: 100_000_000,
//     })
//       .rotate()
//       .resize({
//         width: 2000,
//         withoutEnlargement: true,
//       });

//     switch (outputFormat) {
//       case 'webp':
//         image = image.webp({
//           quality: 92,
//           effort: 4,
//         });
//         break;

//       case 'jpeg':
//         image = image.jpeg({
//           quality: 92,
//           mozjpeg: true,
//         });
//         break;

//       case 'png':
//         image = image.png({
//           compressionLevel: 9,
//           effort: 6,
//         });
//         break;

//       case 'avif':
//         image = image.avif({
//           quality: 85,
//           effort: 4,
//         });
//         break;
//     }

//     const result = await image.toBuffer({
//       resolveWithObject: true,
//     });

//     const directory = path.dirname(sourcePath);

//     const originalFilename = path.basename(
//       file.filename || sourcePath,
//       path.extname(file.filename || sourcePath),
//     );

//     let filename = `${originalFilename}${extension}`;
//     let outputPath = path.join(directory, filename);

//     // Prevent overwriting another uploaded image.
//     try {
//       await fs.access(outputPath);

//       if (outputPath !== sourcePath) {
//         filename = `${originalFilename}-${randomUUID().slice(0, 8)}${extension}`;
//         outputPath = path.join(directory, filename);
//       }
//     } catch {
//       // Output filename is available.
//     }

//     const tempPath = `${outputPath}.${randomUUID()}.tmp`;

//     await fs.writeFile(tempPath, result.data);
//     await fs.rename(tempPath, outputPath);

//     const width = result.info.width;
//     const height = result.info.pageHeight ?? result.info.height;

//     const mimeType = `image/${outputFormat}`;

//     try {
//       if (options.saveMetadata !== false) {
//         await this.saveMetadata(
//           folder,
//           filename,
//           file.originalname,
//           mimeType,
//           result.data.length,
//           width,
//           height,
//         );
//       }
//     } catch (error) {
//       if (outputPath !== sourcePath) {
//         await fs.unlink(outputPath).catch(() => undefined);
//       }
//       throw error;
//     }

//     // Delete the original only after successful processing.
//     if (sourcePath !== outputPath) {
//       await fs.unlink(sourcePath);
//     }

//     // Update Multer's file object so existing controllers and
//     // services automatically use the new WebP filename and path.
//     file.filename = filename;
//     file.path = outputPath;
//     file.destination = directory;
//     file.mimetype = mimeType;
//     file.size = result.data.length;

//     (file as any).imageWidth = width;
//     (file as any).imageHeight = height;

//     return file;
//   }
// }



import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import sharp from 'sharp';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { randomUUID } from 'node:crypto';

import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

export type ImageOutputFormat = 'webp' | 'jpeg' | 'png' | 'avif';

/**
 * Upload optimisation rules (task: Automatic Image Optimisation on Upload).
 * The CMS accepts JPG/PNG/WebP/AVIF up to 1 MB; the server converts every image
 * to WebP and compresses it to under 200 KB.
 */
export const IMAGE_MAX_WIDTH = 2000;            // px - never upscaled, only larger images are reduced
export const IMAGE_TARGET_BYTES = 200 * 1024;   // every optimised image should end up under 200 KB
export const IMAGE_QUALITY_MAX = 90;            // first try - visually lossless
export const IMAGE_QUALITY_MIN = 80;            // preferred floor - quality 80-90 is tried first
export const IMAGE_MIN_WIDTH = 1200;            // width is only reduced down to this while keeping quality 80+
export const IMAGE_QUALITY_FLOOR = 60;          // last resort for very detailed images, below 80 only if 1200 px at q80 is still too big
const WIDTH_STEP = 0.85;                        // each width reduction step keeps 85% of the previous width
const ABSOLUTE_MIN_WIDTH = 320;                 // safety stop

/** Real format from the file's first bytes - the file name / MIME type can lie. */
function sniffImageFormat(buf: Buffer): string | null {
  if (!buf || buf.length < 12) return null;
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpeg';
  if (buf.readUInt32BE(0) === 0x89504e47) return 'png';
  if (buf.toString('ascii', 0, 3) === 'GIF') return 'gif';
  if (buf.toString('ascii', 4, 8) === 'ftyp') {
    return /avif|avis/.test(buf.toString('ascii', 8, 12)) ? 'avif' : 'heic';
  }
  if (/^\s*<(\?xml|svg)/i.test(buf.toString('utf8', 0, 200))) return 'svg';
  return null;
}

/**
 * Many online converters write a wrong RIFF length into the WebP header.
 * Browsers ignore it, but libwebp (sharp) rejects the file as "corrupt header".
 * Returns a copy with the length corrected, or null when nothing needs fixing.
 */
function repairWebpRiffSize(buf: Buffer): Buffer | null {
  if (sniffImageFormat(buf) !== 'webp') return null;
  const expected = buf.length - 8;
  if (buf.readUInt32LE(4) === expected) return null;
  const fixed = Buffer.from(buf);
  fixed.writeUInt32LE(expected, 4);
  return fixed;
}

/** Width/height straight from the WebP header (used when sharp cannot decode it). */
function readWebpSize(buf: Buffer): { width: number; height: number } | null {
  try {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') {
      const bits = buf.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
  } catch {
    /* fall through */
  }
  return null;
}

@Injectable()
export class ImageOptimizationService {

  constructor(
    @InjectRepository(MediaAsset)
    private readonly mediaAssetRepository: Repository<MediaAsset>,
  ) {}

  private async saveMetadata(
    folder: string,
    filename: string,
    originalName: string,
    mimeType: string,
    size: number,
    width: number | null,
    height: number | null,
  ) {
    let asset = await this.mediaAssetRepository.findOne({
      where: { folder, filename },
    });

    if (!asset) {
      asset = this.mediaAssetRepository.create({
        folder,
        filename,
      });
    }

    asset.original_name = originalName;
    asset.mime_type = mimeType;
    asset.size_bytes = size;
    asset.width = width;
    asset.height = height;

    await this.mediaAssetRepository.save(asset);
  }

  async optimize(
    file: Express.Multer.File,
    options: {
      outputFormat?: ImageOutputFormat;
      maxWidth?: number;
      targetBytes?: number;
      saveMetadata?: boolean;
    } = {},
  ) {

    if (!file) return file;

    // Videos and non-image files are not modified.
    if (!file.mimetype?.startsWith('image/')) {
      return file;
    }

    if (!file.path) {
      throw new BadRequestException(
        'Image upload must use disk-based Multer storage.',
      );
    }

    const sourcePath = file.path;
    let inputBuffer: Buffer = await fs.readFile(sourcePath);

    // A 0-byte upload can never be decoded; say so instead of a vague "Invalid image file."
    if (inputBuffer.length === 0) {
      throw new BadRequestException(
        'The uploaded image is empty (0 bytes). Please select the file again.',
      );
    }

    const folder = path.basename(file.destination || path.dirname(sourcePath));
    const realFormat = sniffImageFormat(inputBuffer);

    // Type taken from sharp's own metadata() return - works with every sharp/@types version.
    let metadata: Awaited<ReturnType<ReturnType<typeof sharp>['metadata']>> | undefined;
    let animated = true;

    const readMetadata = async (buffer: Buffer) => {
      try {
        animated = true;
        return await sharp(buffer, { animated: true, limitInputPixels: 100_000_000 }).metadata();
      } catch {
        animated = false;
        return await sharp(buffer, { limitInputPixels: 100_000_000 }).metadata();
      }
    };

    try {
      metadata = await readMetadata(inputBuffer);
    } catch (error) {
      // 1) WebP with a wrong RIFF length (common from online converters): fix the header and retry.
      const repaired = repairWebpRiffSize(inputBuffer);
      if (repaired) {
        try {
          metadata = await readMetadata(repaired);
          inputBuffer = repaired;
        } catch {
          /* still unreadable - handled below */
        }
      }

      if (!metadata) {
        console.error('[ImageOptimization] Could not read image', {
          originalName: file.originalname,
          mimetype: file.mimetype,
          realFormat,
          bytes: inputBuffer.length,
          reason: (error as Error)?.message,
        });

        // 2) Genuine WebP that libvips still can't decode: keep it as uploaded
        //    (already WebP and size-checked by the CMS) instead of rejecting it.
        if (realFormat === 'webp') {
          return this.keepOriginalWebp(file, inputBuffer, folder, options);
        }

        // 3) Renamed file (e.g. HEIC/JPEG saved as .webp): say so clearly.
        if (realFormat && file.mimetype !== `image/${realFormat}`) {
          throw new BadRequestException(
            `"${file.originalname}" is not a real ${String(file.mimetype).replace('image/', '').toUpperCase()} file - it is actually ${realFormat.toUpperCase()}. Convert it to WebP properly and upload again.`,
          );
        }
        throw new BadRequestException('Invalid image file.');
      }
    }

    if (!metadata.format) {
      throw new BadRequestException('Unsupported image format.');
    }


    // Preserve SVG as vector artwork instead of rasterising it.
    if (metadata.format === 'svg') {

      const width = metadata.width ?? null;
      const height = metadata.height ?? null;

      (file as any).imageWidth = width;
      (file as any).imageHeight = height;

      if (options.saveMetadata !== false) {
        await this.saveMetadata(
          folder,
          file.filename,
          file.originalname,
          file.mimetype,
          file.size,
          width,
          height,
        );
      }

      return file;
    }

    const allowedFormats = [
      'jpeg',
      'png',
      'webp',
      'gif',
      'tiff',
      'avif',
      'heif',
    ];

    if (!allowedFormats.includes(metadata.format)) {
      throw new BadRequestException('Unsupported image format.');
    }

    const outputFormat = options.outputFormat || 'webp';

    const extension = {
      webp: '.webp',
      jpeg: '.jpg',
      png: '.png',
      avif: '.avif',
    }[outputFormat];

    const maxWidth = options.maxWidth ?? IMAGE_MAX_WIDTH;
    const targetBytes = options.targetBytes ?? IMAGE_TARGET_BYTES;

    type EncodeResult = { data: Buffer; info: { width: number; height: number; pageHeight?: number; [key: string]: any } };

    // Width the image would have after EXIF rotation (orientations 5-8 swap width and height).
    const orientedWidth =
      metadata.orientation && metadata.orientation >= 5 ? metadata.height ?? 0 : metadata.width ?? 0;
    const startWidth = Math.min(maxWidth, orientedWidth || maxWidth);

    // One encode at a given width + quality. Never upscales.
    const encode = (width: number, quality: number, effort = 4): Promise<EncodeResult> => {
      let image = sharp(inputBuffer, {
        animated,
        limitInputPixels: 100_000_000,
      })
        .rotate()
        .resize({
          width,
          withoutEnlargement: true,
        });

      switch (outputFormat) {
        case 'webp':
          image = image.webp({ quality, effort, smartSubsample: true });
          break;
        case 'jpeg':
          image = image.jpeg({ quality, mozjpeg: true });
          break;
        case 'png':
          // PNG is lossless - quality does not apply, only the compression level.
          image = image.png({ compressionLevel: 9, effort: 6 });
          break;
        case 'avif':
          image = image.avif({ quality, effort });
          break;
      }

      return image.toBuffer({ resolveWithObject: true }) as Promise<EncodeResult>;
    };

    const fits = (r: EncodeResult) => r.data.length <= targetBytes;

    // Highest quality in [low, high] that fits at this width (binary search).
    // Returns null when even `low` is too big (along with that smallest attempt).
    const bestQualityAt = async (width: number, low: number, high: number) => {
      const top = await encode(width, high);
      if (fits(top)) return { fit: top, quality: high, smallest: top };
      if (outputFormat === 'png') return { fit: null, quality: null, smallest: top };

      const bottom = await encode(width, low);
      if (!fits(bottom)) return { fit: null, quality: low, smallest: bottom };

      let best = bottom;
      let bestQuality = low;
      let lo = low + 1;
      let hi = high - 1;
      while (lo <= hi) {
        const quality = Math.floor((lo + hi) / 2);
        const attempt = await encode(width, quality);
        if (fits(attempt)) {
          best = attempt;
          bestQuality = quality;
          lo = quality + 1;
        } else {
          hi = quality - 1;
        }
      }
      return { fit: best, quality: bestQuality, smallest: bottom };
    };

    let result: EncodeResult;
    let usedQuality: number | null = null;
    let usedWidth = startWidth;
    try {
      // 1) Full size (max 2000 px): highest quality 90 -> 80 that fits under 200 KB.
      let attempt = await bestQualityAt(startWidth, IMAGE_QUALITY_MIN, IMAGE_QUALITY_MAX);
      result = attempt.fit ?? attempt.smallest;
      usedQuality = attempt.quality;

      // 2) Still too big: reduce width step by step (down to 1200 px), keeping quality 80-90.
      let width = startWidth;
      while (!attempt.fit && Math.round(width * WIDTH_STEP) >= IMAGE_MIN_WIDTH) {
        width = Math.round(width * WIDTH_STEP);
        attempt = await bestQualityAt(width, IMAGE_QUALITY_MIN, IMAGE_QUALITY_MAX);
        result = attempt.fit ?? attempt.smallest;
        usedQuality = attempt.quality;
        usedWidth = width;
      }

      // 3) Very detailed image: at the smallest preferred width allow quality 79 -> 60.
      if (!attempt.fit && outputFormat !== 'png') {
        attempt = await bestQualityAt(width, IMAGE_QUALITY_FLOOR, IMAGE_QUALITY_MIN - 1);
        result = attempt.fit ?? attempt.smallest;
        usedQuality = attempt.quality;
        usedWidth = width;
      }

      // 4) Last resort: keep shrinking the width at the floor quality until it fits.
      while (!fits(result) && Math.round(width * WIDTH_STEP) >= ABSOLUTE_MIN_WIDTH) {
        width = Math.round(width * WIDTH_STEP);
        result = await encode(width, IMAGE_QUALITY_FLOOR);
        usedQuality = outputFormat === 'png' ? null : IMAGE_QUALITY_FLOOR;
        usedWidth = width;
      }

      if (!fits(result)) {
        console.warn('[ImageOptimization] Could not reach the size target', {
          originalName: file.originalname,
          bytes: result.data.length,
          targetBytes,
        });
      } else if (usedWidth < startWidth || (usedQuality !== null && usedQuality < IMAGE_QUALITY_MIN)) {
        console.log('[ImageOptimization] Extra compression applied to reach the size target', {
          originalName: file.originalname,
          width: result.info.width,
          quality: usedQuality,
          bytes: result.data.length,
        });
      }

      // 4) Never make a file worse: if the upload is already this format, already within
      //    maxWidth, already under 200 KB and smaller than our re-encode, keep the original bytes.
      const sameFormat =
        metadata.format === outputFormat ||
        (outputFormat === 'avif' && realFormat === 'avif'); // sharp reports AVIF as 'heif'
      const noRotation = !metadata.orientation || metadata.orientation === 1;
      const withinWidth = (metadata.width ?? Infinity) <= maxWidth;
      if (
        sameFormat &&
        noRotation &&
        withinWidth &&
        inputBuffer.length <= targetBytes &&
        inputBuffer.length < result.data.length
      ) {
        result = {
          data: inputBuffer,
          info: {
            width: metadata.width as number,
            height: (metadata.pageHeight ?? metadata.height) as number,
          },
        };
        usedQuality = null; // original encode kept
      }
    } catch (error) {
      // Header was readable but the pixel data was not - same WebP fallback as above.
      if (realFormat === 'webp') {
        console.error('[ImageOptimization] Could not re-encode WebP, keeping original', {
          originalName: file.originalname,
          reason: (error as Error)?.message,
        });
        return this.keepOriginalWebp(file, inputBuffer, folder, options);
      }
      throw new BadRequestException('Invalid image file.');
    }

    const directory = path.dirname(sourcePath);

    const originalFilename = path.basename(
      file.filename || sourcePath,
      path.extname(file.filename || sourcePath),
    );

    let filename = `${originalFilename}${extension}`;
    let outputPath = path.join(directory, filename);

    // Prevent overwriting another uploaded image.
    try {
      await fs.access(outputPath);

      if (outputPath !== sourcePath) {
        filename = `${originalFilename}-${randomUUID().slice(0, 8)}${extension}`;
        outputPath = path.join(directory, filename);
      }
    } catch {
      // Output filename is available.
    }

    const tempPath = `${outputPath}.${randomUUID()}.tmp`;

    await fs.writeFile(tempPath, result.data);
    await fs.rename(tempPath, outputPath);

    const width = result.info.width;
    const height = result.info.pageHeight ?? result.info.height;

    const mimeType = `image/${outputFormat}`;

    try {
      if (options.saveMetadata !== false) {
        await this.saveMetadata(
          folder,
          filename,
          file.originalname,
          mimeType,
          result.data.length,
          width,
          height,
        );
      }
    } catch (error) {
      if (outputPath !== sourcePath) {
        await fs.unlink(outputPath).catch(() => undefined);
      }
      throw error;
    }

    // Delete the original only after successful processing.
    if (sourcePath !== outputPath) {
      await fs.unlink(sourcePath);
    }

    // Update Multer's file object so existing controllers and
    // services automatically use the new WebP filename and path.
    file.filename = filename;
    file.path = outputPath;
    file.destination = directory;
    file.mimetype = mimeType;
    file.size = result.data.length;

    (file as any).imageWidth = width;
    (file as any).imageHeight = height;
    (file as any).imageQuality = usedQuality;
    (file as any).overSizeTarget = result.data.length > targetBytes;

    return file;
  }

  /** Keeps an already-WebP upload as uploaded (with the repaired header if it needed one). */
  private async keepOriginalWebp(
    file: Express.Multer.File,
    buffer: Buffer,
    folder: string,
    options: { saveMetadata?: boolean },
  ) {
    const directory = path.dirname(file.path);
    const base = path.basename(file.filename || file.path, path.extname(file.filename || file.path));
    let filename = `${base}.webp`;
    let outputPath = path.join(directory, filename);

    if (outputPath !== file.path) {
      try {
        await fs.access(outputPath);
        filename = `${base}-${randomUUID().slice(0, 8)}.webp`;
        outputPath = path.join(directory, filename);
      } catch {
        /* name is free */
      }
    }

    await fs.writeFile(outputPath, buffer);
    if (outputPath !== file.path) {
      await fs.unlink(file.path).catch(() => undefined);
    }

    const size = readWebpSize(buffer);
    file.filename = filename;
    file.path = outputPath;
    file.destination = directory;
    file.mimetype = 'image/webp';
    file.size = buffer.length;
    (file as any).imageWidth = size?.width ?? null;
    (file as any).imageHeight = size?.height ?? null;

    if (options.saveMetadata !== false) {
      await this.saveMetadata(
        folder,
        filename,
        file.originalname,
        'image/webp',
        buffer.length,
        size?.width ?? null,
        size?.height ?? null,
      );
    }

    return file;
  }
}