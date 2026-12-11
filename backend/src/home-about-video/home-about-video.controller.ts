// // import { Controller, Get, Patch, Body, UseGuards, UseInterceptors, UploadedFiles } from '@nestjs/common';
// // import { FileFieldsInterceptor } from '@nestjs/platform-express';
// // import { AuthGuard } from '@nestjs/passport';
// // import { HomeAboutVideoService } from './home-about-video.service';
// // import { diskStorage } from 'multer';
// // import { extname } from 'path';

// // @Controller('home-about-video')
// // export class HomeAboutVideoController {
// //   constructor(private readonly service: HomeAboutVideoService) {}

// //   @Get()
// //   getSettings() {
// //     return this.service.getSettings();
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch()
// //   @UseInterceptors(FileFieldsInterceptor([
// //     { name: 'image', maxCount: 1 },
// //     { name: 'video', maxCount: 1 }
// //   ], {
// //     storage: diskStorage({
// //       destination: './uploads/about',
// //       filename: (req, file, cb) => {
// //         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
// //         cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
// //       },
// //     }),
// //     limits: { fileSize: 100 * 1024 * 1024 } // 100MB Limit for Video
// //   }))
// //   updateSettings(
// //     @Body() dto: any,
// //     @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] }
// //   ) {
// //     const imagePath = files?.image ? files.image[0].path : null;
// //     const videoPath = files?.video ? files.video[0].path : null;
// //     return this.service.updateSettings(dto, imagePath, videoPath);
// //   }
// // }



// import { Controller, Get, Patch, Body, UseGuards, UseInterceptors, UploadedFiles } from '@nestjs/common';
// import { FileFieldsInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { HomeAboutVideoService } from './home-about-video.service';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

// @Controller('home-about-video')
// export class HomeAboutVideoController {
//   constructor(
//     private readonly service: HomeAboutVideoService,
//     private readonly imageOptimizer: ImageOptimizationService,
//   ) {}

//   @Get()
//   getSettings() {
//     return this.service.getSettings();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch()
//   @UseInterceptors(FileFieldsInterceptor([
//     { name: 'image', maxCount: 1 },
//     { name: 'video', maxCount: 1 }
//   ], {
//     storage: diskStorage({
//       destination: './uploads/about',
//       filename: (req, file, cb) => {
//         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//         cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
//       },
//     }),
//     limits: { fileSize: 100 * 1024 * 1024 } // 100MB Limit for Video
//   }))
//   async updateSettings(
//     @Body() dto: any,
//     @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] }
//   ) {
//     if (files?.image?.[0]?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(files.image[0]);
//     }
//     const imagePath = files?.image ? files.image[0].path : null;
//     const videoPath = files?.video ? files.video[0].path : null;
//     return this.service.updateSettings(dto, imagePath, videoPath);
//   }
// }




// import { Controller, Get, Patch, Body, UseGuards, UseInterceptors, UploadedFiles } from '@nestjs/common';
// import { FileFieldsInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { HomeAboutVideoService } from './home-about-video.service';
// import { diskStorage } from 'multer';
// import { extname } from 'path';

// @Controller('home-about-video')
// export class HomeAboutVideoController {
//   constructor(private readonly service: HomeAboutVideoService) {}

//   @Get()
//   getSettings() {
//     return this.service.getSettings();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch()
//   @UseInterceptors(FileFieldsInterceptor([
//     { name: 'image', maxCount: 1 },
//     { name: 'video', maxCount: 1 }
//   ], {
//     storage: diskStorage({
//       destination: './uploads/about',
//       filename: (req, file, cb) => {
//         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//         cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
//       },
//     }),
//     limits: { fileSize: 100 * 1024 * 1024 } // 100MB Limit for Video
//   }))
//   updateSettings(
//     @Body() dto: any,
//     @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] }
//   ) {
//     const imagePath = files?.image ? files.image[0].path : null;
//     const videoPath = files?.video ? files.video[0].path : null;
//     return this.service.updateSettings(dto, imagePath, videoPath);
//   }
// }



import { Controller, Get, Patch, Body, UseGuards, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { HomeAboutVideoService } from './home-about-video.service';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';
import { assertValidVideoUpload } from '../common/video-upload/video-upload.util';

@Controller('home-about-video')
export class HomeAboutVideoController {
  constructor(
    private readonly service: HomeAboutVideoService,
    private readonly imageOptimizer: ImageOptimizationService,
  ) {}

  @Get()
  getSettings() {
    return this.service.getSettings();
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch()
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'image', maxCount: 1 },
    { name: 'video', maxCount: 1 },
    { name: 'poster', maxCount: 1 }
  ], {
    storage: diskStorage({
      destination: './uploads/about',
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
      },
    }),
    limits: { fileSize: 100 * 1024 * 1024 } // 100MB Limit for Video
  }))
  async updateSettings(
    @Body() dto: any,
    @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[], poster?: Express.Multer.File[] }
  ) {
    // Task 32: MP4/WebM only, max 10 MB (deletes the uploaded files and returns 400 if invalid)
    assertValidVideoUpload(files?.video?.[0], [files?.image?.[0], files?.poster?.[0]]);

    if (files?.image?.[0]?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(files.image[0]);
    }
    const imagePath = files?.image ? files.image[0].path : null;
    const videoPath = files?.video ? files.video[0].path : null;
    const posterPath = files?.poster ? files.poster[0].path : null;
    return this.service.updateSettings(dto, imagePath, videoPath, posterPath);
  }
}
