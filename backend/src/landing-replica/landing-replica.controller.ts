// import {
//   BadRequestException, Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post,
//   UploadedFile, UseGuards, UseInterceptors,
// } from '@nestjs/common';
// import { FileInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import { LandingReplicaService } from './landing-replica.service';
// import { CreateLandingReplicaDto, UpdateLandingReplicaDto } from './dto/landing-replica.dto';

// @Controller('landing-replica')
// export class LandingReplicaController {
//   constructor(private readonly service: LandingReplicaService) {}

//   // ----- public (read by the Next.js middleware / replica page) -----
//   @Get('slugs')
//   slugs() {
//     return this.service.activeSlugs();
//   }

//   @Get('by-slug/:slug')
//   bySlug(@Param('slug') slug: string) {
//     return this.service.findPublicBySlug(slug);
//   }

//   // ----- admin only (JWT) -----
//   @UseGuards(AuthGuard('jwt'))
//   @Get()
//   list() {
//     return this.service.list();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post('upload')
//   @UseInterceptors(
//     FileInterceptor('image', {
//       storage: diskStorage({
//         destination: './uploads/landing-replica',
//         filename: (_req, file, cb) => cb(null, `replica-${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname).toLowerCase()}`),
//       }),
//       limits: { fileSize: 2 * 1024 * 1024 },
//       fileFilter: (_req, file, cb) =>
//         ['image/webp', 'image/png', 'image/jpeg'].includes(file.mimetype)
//           ? cb(null, true)
//           : cb(new BadRequestException('Only .webp, .png or .jpg images are allowed.'), false),
//     }),
//   )
//   upload(@UploadedFile() file: Express.Multer.File) {
//     if (!file) throw new BadRequestException('No image received.');
//     return { url: `${process.env.BASE_URL || 'http://localhost:9999'}/uploads/landing-replica/${file.filename}` };
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Get(':id')
//   one(@Param('id', ParseIntPipe) id: number) {
//     return this.service.findOne(id);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post()
//   create(@Body() dto: CreateLandingReplicaDto) {
//     return this.service.create(dto);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id')
//   update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLandingReplicaDto) {
//     return this.service.update(id, dto);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Delete(':id')
//   remove(@Param('id', ParseIntPipe) id: number) {
//     return this.service.remove(id);
//   }
// }




import {
  BadRequestException, Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post,
  UploadedFile, UseGuards, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { LandingReplicaService } from './landing-replica.service';
import { CreateLandingReplicaDto, UpdateLandingReplicaDto } from './dto/landing-replica.dto';
import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

@Controller('landing-replica')
export class LandingReplicaController {
  constructor(
    private readonly service: LandingReplicaService,
    private readonly imageOptimizer: ImageOptimizationService,
  ) {}

  // ----- public (read by the Next.js middleware / replica page) -----
  @Get('slugs')
  slugs() {
    return this.service.activeSlugs();
  }

  @Get('by-slug/:slug')
  bySlug(@Param('slug') slug: string) {
    return this.service.findPublicBySlug(slug);
  }

  // ----- admin only (JWT) -----
  @UseGuards(AuthGuard('jwt'))
  @Get()
  list() {
    return this.service.list();
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/landing-replica',
        filename: (_req, file, cb) => cb(null, `replica-${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname).toLowerCase()}`),
      }),
      // Allow a larger source; Sharp optimises and resizes it after Multer saves it.
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (_req, file, cb) =>
        ['image/webp', 'image/png', 'image/jpeg', 'image/avif', 'image/svg+xml'].includes(file.mimetype)
          ? cb(null, true)
          : cb(new BadRequestException('Only JPG, PNG, WebP, AVIF or SVG images are allowed.'), false),
    }),
  )
  async upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No image received.');
    if (file.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    return { url: `${process.env.BASE_URL || 'http://localhost:9999'}/uploads/landing-replica/${file.filename}` };
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  one(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() dto: CreateLandingReplicaDto) {
    return this.service.create(dto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLandingReplicaDto) {
    return this.service.update(id, dto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
