// // import {
// //   BadRequestException,
// //   Body,
// //   Controller,
// //   Get,
// //   Patch,
// //   UploadedFiles,
// //   UseGuards,
// //   UseInterceptors,
// // } from '@nestjs/common';
// // import { FileFieldsInterceptor } from '@nestjs/platform-express';
// // import { AuthGuard } from '@nestjs/passport';
// // import { diskStorage } from 'multer';
// // import { extname } from 'path';
// // import { EstimatorHomePageService } from './estimator-home-page.service';

// // @Controller('estimator-home-page')
// // export class EstimatorHomePageController {
// //   constructor(private readonly service: EstimatorHomePageService) {}

// //   // Public: used by the /estimator-for-home page.
// //   @Get()
// //   getSettings() {
// //     return this.service.getSettings();
// //   }

// //   // Admin only (same JWT guard as the other CMS modules).
// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch()
// //   @UseInterceptors(
// //     FileFieldsInterceptor(
// //       [
// //         { name: 'apartment_image', maxCount: 1 },
// //         { name: 'villa_image', maxCount: 1 },
// //         { name: 'flat_image', maxCount: 1 },
// //       ],
// //       {
// //         storage: diskStorage({
// //           destination: './uploads/estimator-home',
// //           filename: (req, file, cb) => {
// //             const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
// //             cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname).toLowerCase()}`);
// //           },
// //         }),
// //         limits: { fileSize: 2 * 1024 * 1024 },
// //         fileFilter: (req, file, cb) => {
// //           if (/^image\/(jpeg|png|webp|avif)$/.test(file.mimetype)) {
// //             cb(null, true);
// //           } else {
// //             cb(new BadRequestException('Only JPG, PNG, WEBP or AVIF images are allowed.'), false);
// //           }
// //         },
// //       },
// //     ),
// //   )
// //   updateSettings(
// //     @Body() dto: any,
// //     @UploadedFiles() files: Record<string, Express.Multer.File[]>,
// //   ) {
// //     return this.service.updateSettings(dto, files);
// //   }
// // }



// import {
//   BadRequestException,
//   Body,
//   Controller,
//   Get,
//   Patch,
//   UploadedFiles,
//   UseGuards,
//   UseInterceptors,
// } from '@nestjs/common';
// import { FileFieldsInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import { EstimatorHomePageService } from './estimator-home-page.service';

// @Controller('estimator-home-page')
// export class EstimatorHomePageController {
//   constructor(private readonly service: EstimatorHomePageService) {}

//   // Public: used by the /estimator-for-home page.
//   @Get()
//   getSettings() {
//     return this.service.getSettings();
//   }

//   // Admin only (same JWT guard as the other CMS modules).
//   @UseGuards(AuthGuard('jwt'))
//   @Patch()
//   @UseInterceptors(
//     FileFieldsInterceptor(
//       [
//         { name: 'apartment_image', maxCount: 1 },
//         { name: 'villa_image', maxCount: 1 },
//         { name: 'flat_image', maxCount: 1 },
//       ],
//       {
//         storage: diskStorage({
//           destination: './uploads/estimator-home',
//           filename: (req, file, cb) => {
//             const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//             cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname).toLowerCase()}`);
//           },
//         }),
//         limits: { fileSize: 200 * 1024 }, // 200 KB
//         fileFilter: (req, file, cb) => {
//           if (file.mimetype === 'image/webp') {
//             cb(null, true);
//           } else {
//             cb(new BadRequestException('Only .webp images are allowed.'), false);
//           }
//         },
//       },
//     ),
//   )
//   updateSettings(
//     @Body() dto: any,
//     @UploadedFiles() files: Record<string, Express.Multer.File[]>,
//   ) {
//     return this.service.updateSettings(dto, files);
//   }
// }




// import {
//   BadRequestException,
//   Body,
//   Controller,
//   Get,
//   Patch,
//   UploadedFiles,
//   UseGuards,
//   UseInterceptors,
// } from '@nestjs/common';
// import { FileFieldsInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import { EstimatorHomePageService } from './estimator-home-page.service';

// @Controller('estimator-home-page')
// export class EstimatorHomePageController {
//   constructor(private readonly service: EstimatorHomePageService) {}

//   // Public: used by the /estimator-for-home page.
//   @Get()
//   getSettings() {
//     return this.service.getSettings();
//   }

//   // Admin only (same JWT guard as the other CMS modules).
//   @UseGuards(AuthGuard('jwt'))
//   @Patch()
//   @UseInterceptors(
//     FileFieldsInterceptor(
//       [
//         { name: 'apartment_image', maxCount: 1 },
//         { name: 'villa_image', maxCount: 1 },
//         { name: 'flat_image', maxCount: 1 },
//       ],
//       {
//         storage: diskStorage({
//           destination: './uploads/estimator-home',
//           filename: (req, file, cb) => {
//             const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//             cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname).toLowerCase()}`);
//           },
//         }),
//         limits: { fileSize: 2 * 1024 * 1024 },
//         fileFilter: (req, file, cb) => {
//           if (/^image\/(jpeg|png|webp|avif)$/.test(file.mimetype)) {
//             cb(null, true);
//           } else {
//             cb(new BadRequestException('Only JPG, PNG, WEBP or AVIF images are allowed.'), false);
//           }
//         },
//       },
//     ),
//   )
//   updateSettings(
//     @Body() dto: any,
//     @UploadedFiles() files: Record<string, Express.Multer.File[]>,
//   ) {
//     return this.service.updateSettings(dto, files);
//   }
// }



import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Patch,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { EstimatorHomePageService } from './estimator-home-page.service';
import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

@Controller('estimator-home-page')
export class EstimatorHomePageController {
  constructor(
    private readonly service: EstimatorHomePageService,
    private readonly imageOptimizer: ImageOptimizationService,
  ) {}

  // Public: used by the /estimator-for-home page.
  @Get()
  getSettings() {
    return this.service.getSettings();
  }

  // Admin only (same JWT guard as the other CMS modules).
  @UseGuards(AuthGuard('jwt'))
  @Patch()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'apartment_image', maxCount: 1 },
        { name: 'villa_image', maxCount: 1 },
        { name: 'flat_image', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: './uploads/estimator-home',
          filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname).toLowerCase()}`);
          },
        }),
        // Accept a larger source image; Sharp converts/resizes it after upload.
        limits: { fileSize: 10 * 1024 * 1024 },
        fileFilter: (req, file, cb) => {
          if (/^image\/(jpeg|png|webp|avif|svg\+xml)$/.test(file.mimetype)) {
            cb(null, true);
          } else {
            cb(new BadRequestException('Only JPG, PNG, WebP, AVIF or SVG images are allowed.'), false);
          }
        },
      },
    ),
  )
  async updateSettings(
    @Body() dto: any,
    @UploadedFiles() files: Record<string, Express.Multer.File[]>,
  ) {
    const uploadedImages = Object.values(files ?? {}).flatMap((items) => items ?? []);
    await Promise.all(uploadedImages.map((file) => this.imageOptimizer.optimize(file)));
    return this.service.updateSettings(dto, files);
  }
}
