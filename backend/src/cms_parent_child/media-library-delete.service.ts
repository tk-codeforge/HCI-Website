// import {
//     BadRequestException,
//     Injectable,
//     NotFoundException,
//   } from '@nestjs/common';
//   import { InjectRepository } from '@nestjs/typeorm';
//   import { Repository } from 'typeorm';
//   import { basename, isAbsolute, relative, resolve } from 'path';
//   import * as fs from 'fs';
//   import { MediaAsset } from './entities/media-asset.entity';
  
//   @Injectable()
//   export class MediaLibraryDeleteService {
//     private readonly allowedFolders = new Set([
//       'parent-child',
//       'portfolio-projects',
//       'cms-content',
//       'blog',
//       'experience-center',
//       'design-gallery',
//       'city',
//       'about',
//       'product',
//       'job-application',
//       'experience-center-assets',
//     ]);
  
//     constructor(
//       @InjectRepository(MediaAsset)
//       private readonly mediaAssetRepository: Repository<MediaAsset>,
//     ) {}
  
//     private resolveUploadDirectory(folder: string): string {
//       const candidates = [
//         resolve(process.cwd(), 'uploads', folder),
//         resolve(__dirname, '..', '..', 'uploads', folder),
//         resolve(process.cwd(), 'backend', 'uploads', folder),
//       ];
  
//       return candidates.find((candidate) => fs.existsSync(candidate)) || candidates[0];
//     }
  
//     async deleteMedia(filename: string, requestedFolder?: string) {
//       const folder = requestedFolder || 'parent-child';
  
//       if (!this.allowedFolders.has(folder)) {
//         throw new BadRequestException('Invalid media folder.');
//       }
  
//       if (
//         !filename ||
//         filename !== basename(filename) ||
//         filename === '.' ||
//         filename === '..' ||
//         filename.startsWith('.') ||
//         filename.includes('\0')
//       ) {
//         throw new BadRequestException('Invalid media filename.');
//       }
  
//       // This file is used as the default placeholder for CMS image slots.
//       if (folder === 'parent-child' && filename.toLowerCase() === 'default.png') {
//         throw new BadRequestException(
//           'The default placeholder image cannot be deleted.',
//         );
//       }
  
//       const uploadDirectory = this.resolveUploadDirectory(folder);
  
//       if (!fs.existsSync(uploadDirectory)) {
//         throw new NotFoundException('Media folder not found.');
//       }
  
//       const realUploadDirectory = fs.realpathSync(uploadDirectory);
//       const targetPath = resolve(realUploadDirectory, filename);
//       const relativeTargetPath = relative(realUploadDirectory, targetPath);
  
//       if (
//         !relativeTargetPath ||
//         relativeTargetPath.startsWith('..') ||
//         isAbsolute(relativeTargetPath)
//       ) {
//         throw new BadRequestException('Invalid media file path.');
//       }
  
//       if (!fs.existsSync(targetPath)) {
//         throw new NotFoundException('Image not found.');
//       }
  
//       const fileStats = fs.lstatSync(targetPath);
  
//       // Do not follow or delete symbolic links from an uploads directory.
//       if (!fileStats.isFile() || fileStats.isSymbolicLink()) {
//         throw new BadRequestException('Only regular media files can be deleted.');
//       }
  
//       fs.unlinkSync(targetPath);
  
//       // Remove its saved alt-text/metadata record as well. Media files that were
//       // uploaded before MediaAsset tracking existed may not have a database row.
//       await this.mediaAssetRepository.delete({ filename, folder });
  
//       return {
//         message: 'Image deleted successfully.',
//         filename,
//         folder,
//       };
//     }
//   }
  



import {
    BadRequestException,
    Injectable,
    NotFoundException,
  } from '@nestjs/common';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository } from 'typeorm';
  import { basename, isAbsolute, relative, resolve } from 'path';
  import * as fs from 'fs';
  import { MediaAsset } from './entities/media-asset.entity';
  
  @Injectable()
  export class MediaLibraryDeleteService {
    private readonly allowedFolders = new Set([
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
    ]);
  
    constructor(
      @InjectRepository(MediaAsset)
      private readonly mediaAssetRepository: Repository<MediaAsset>,
    ) {}
  
    private resolveUploadDirectory(folder: string): string {
      const candidates = [
        resolve(process.cwd(), 'uploads', folder),
        resolve(__dirname, '..', '..', 'uploads', folder),
        resolve(process.cwd(), 'backend', 'uploads', folder),
      ];
  
      return candidates.find((candidate) => fs.existsSync(candidate)) || candidates[0];
    }
  
    async deleteMedia(filename: string, requestedFolder?: string) {
      const folder = requestedFolder || 'parent-child';
  
      if (!this.allowedFolders.has(folder)) {
        throw new BadRequestException('Invalid media folder.');
      }
  
      if (
        !filename ||
        filename !== basename(filename) ||
        filename === '.' ||
        filename === '..' ||
        filename.startsWith('.') ||
        filename.includes('\0')
      ) {
        throw new BadRequestException('Invalid media filename.');
      }
  
      // This file is used as the default placeholder for CMS image slots.
      if (folder === 'parent-child' && filename.toLowerCase() === 'default.png') {
        throw new BadRequestException(
          'The default placeholder image cannot be deleted.',
        );
      }
  
      const uploadDirectory = this.resolveUploadDirectory(folder);
  
      if (!fs.existsSync(uploadDirectory)) {
        throw new NotFoundException('Media folder not found.');
      }
  
      const realUploadDirectory = fs.realpathSync(uploadDirectory);
      const targetPath = resolve(realUploadDirectory, filename);
      const relativeTargetPath = relative(realUploadDirectory, targetPath);
  
      if (
        !relativeTargetPath ||
        relativeTargetPath.startsWith('..') ||
        isAbsolute(relativeTargetPath)
      ) {
        throw new BadRequestException('Invalid media file path.');
      }
  
      if (!fs.existsSync(targetPath)) {
        throw new NotFoundException('Image not found.');
      }
  
      const fileStats = fs.lstatSync(targetPath);
  
      // Do not follow or delete symbolic links from an uploads directory.
      if (!fileStats.isFile() || fileStats.isSymbolicLink()) {
        throw new BadRequestException('Only regular media files can be deleted.');
      }
  
      fs.unlinkSync(targetPath);
  
      // Remove its saved alt-text/metadata record as well. Media files that were
      // uploaded before MediaAsset tracking existed may not have a database row.
      await this.mediaAssetRepository.delete({ filename, folder });
  
      return {
        message: 'Image deleted successfully.',
        filename,
        folder,
      };
    }
  }
  