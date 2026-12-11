// import {
//   BadRequestException, Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query, Request,
//   UploadedFile, UseGuards, UseInterceptors,
// } from '@nestjs/common';
// import { AuthGuard } from '@nestjs/passport';
// import { FileInterceptor } from '@nestjs/platform-express';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import * as fs from 'fs';
// import { Express } from 'express';
// import { BRAND_UPLOAD_DIR, BrandPartnersService } from './brand-partners.service';
// import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// // Own folder + own route prefix, so nothing can collide with other uploads.
// // Same image rule as the rest of the CMS: .webp only, max 200 KB.
// const logoUpload = FileInterceptor('logo', {
//   storage: diskStorage({
//     destination: (req, file, cb) => {
//       if (!fs.existsSync(BRAND_UPLOAD_DIR)) fs.mkdirSync(BRAND_UPLOAD_DIR, { recursive: true });
//       cb(null, BRAND_UPLOAD_DIR);
//     },
//     filename: (req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname).toLowerCase()}`),
//   }),
//   limits: { fileSize: 200 * 1024 },
//   fileFilter: (req, file, cb) => {
//     if (file.mimetype !== 'image/webp') return cb(new BadRequestException('Only .webp images are allowed.'), false);
//     cb(null, true);
//   },
// });

// @Controller('brand-partners')
// export class BrandPartnersController {
//   constructor(private readonly service: BrandPartnersService) {}

//   // PUBLIC - used by the website: /brand-partners/public?path=/about-us
//   @Get('public')
//   getPublic(@Query('path') path: string) {
//     return this.service.getPublic(path || '/');
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Get('settings')
//   getSettings() {
//     return this.service.getSettings();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Put('settings')
//   updateSettings(@Body() body: any, @Request() req) {
//     return this.service.updateSettings(body, req.user);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('reorder')
//   reorder(@Body() body: { ids: number[] }) {
//     return this.service.reorder(body?.ids);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Get()
//   findAll() {
//     return this.service.findAll();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post()
//   @UseInterceptors(logoUpload)
//   create(@Body() body: any, @UploadedFile() file: Express.Multer.File, @Request() req) {
//     return this.service.create(body, file, req.user);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id')
//   @UseInterceptors(logoUpload)
//   update(@Param('id', ParseIntPipe) id: number, @Body() body: any, @UploadedFile() file: Express.Multer.File, @Request() req) {
//     return this.service.update(id, body, file, req.user);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Delete(':id')
//   remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
//     ensureCmsDeletePermission(req.user);
//     return this.service.remove(id);
//   }
// }



import {
  BadRequestException, Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query, Request,
  UploadedFile, UseGuards, UseInterceptors,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import * as fs from 'fs';
import { Express } from 'express';
import { BRAND_UPLOAD_DIR, BrandPartnersService } from './brand-partners.service';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

// Own folder + route prefix. Source images are accepted up to 10 MB and
// converted to WebP by ImageOptimizationService before the filename is saved.
const logoUpload = FileInterceptor('logo', {
  storage: diskStorage({
    destination: (req, file, cb) => {
      if (!fs.existsSync(BRAND_UPLOAD_DIR)) fs.mkdirSync(BRAND_UPLOAD_DIR, { recursive: true });
      cb(null, BRAND_UPLOAD_DIR);
    },
    filename: (req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!/^image\/(jpeg|png|webp|avif|svg\+xml)$/.test(file.mimetype)) {
      return cb(new BadRequestException('Only JPG, PNG, WebP, AVIF or SVG images are allowed.'), false);
    }
    cb(null, true);
  },
});

@Controller('brand-partners')
export class BrandPartnersController {
  constructor(
    private readonly service: BrandPartnersService,
    private readonly imageOptimizer: ImageOptimizationService,
  ) {}

  // PUBLIC - used by the website: /brand-partners/public?path=/about-us
  @Get('public')
  getPublic(@Query('path') path: string) {
    return this.service.getPublic(path || '/');
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('settings')
  getSettings() {
    return this.service.getSettings();
  }

  @UseGuards(AuthGuard('jwt'))
  @Put('settings')
  updateSettings(@Body() body: any, @Request() req) {
    return this.service.updateSettings(body, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('reorder')
  reorder(@Body() body: { ids: number[] }) {
    return this.service.reorder(body?.ids);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll() {
    return this.service.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @UseInterceptors(logoUpload)
  async create(@Body() body: any, @UploadedFile() file: Express.Multer.File, @Request() req) {
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    return this.service.create(body, file, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  @UseInterceptors(logoUpload)
  async update(@Param('id', ParseIntPipe) id: number, @Body() body: any, @UploadedFile() file: Express.Multer.File, @Request() req) {
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    return this.service.update(id, body, file, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.service.remove(id);
  }
}
