import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Request, UseGuards, BadRequestException } from '@nestjs/common';
import { SeoTagService } from './seo_tag.service';
import { CreateSeoTagDto } from './dto/create-seo_tag.dto';
import { UpdateSeoTagDto } from './dto/update-seo_tag.dto';
import { AuthGuard } from '@nestjs/passport';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
 import { PageMediaService } from '../page-media/page-media.service';

@Controller('seo-tag')
export class SeoTagController {
  // constructor(private readonly seoTagService: SeoTagService) {}

  constructor(
      private readonly seoTagService: SeoTagService,
      private readonly pageMediaService: PageMediaService,
    ) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createSeoTagDto: CreateSeoTagDto, @Request() req) {
    return this.seoTagService.create(createSeoTagDto, req.user);
  }

  @Get()
  findAll(@Query('status') status?: string) {
    return this.seoTagService.findAll(status);
  }

  // 🌟 Endpoint to fetch by route path (Must be placed BEFORE ':id')
  // @Get('route')
  // findByRoute(@Query('path') path: string) {
  //   if (!path) throw new BadRequestException('Path query parameter is required');
  //   return this.seoTagService.findByPageName(path);
  // }

@Get('route')
    async findByRoute(@Query('path') path: string) {
      if (!path) throw new BadRequestException('Path query parameter is required');
      const record = await this.seoTagService.findByPageName(path);
      // Featured Image (CMS > Page Images & Devices) becomes the share image when no og_image is set
      return this.pageMediaService.withFeaturedImage(record, path);
    }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.seoTagService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSeoTagDto: UpdateSeoTagDto, @Request() req) {
    return this.seoTagService.update(+id, updateSeoTagDto, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.seoTagService.remove(+id);
  }

  // Add this endpoint inside the SeoTagController class
  @Get('migrate-legacy-data')
  migrateData() {
    return this.seoTagService.migrateLegacyData();
  }
}

