import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Request, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { BlogTaxonomyService } from './blog-taxonomy.service';
import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

@Controller('blog-taxonomy')
export class BlogTaxonomyController {
  constructor(private service: BlogTaxonomyService, private imageOptimizer: ImageOptimizationService) {}
  @Get('categories') categories() { return this.service.listCategories(); }
  @Get('tags') tags() { return this.service.listTags(); }
  @Get('authors') authors() { return this.service.listAuthors(); }

  @UseGuards(AuthGuard('jwt')) @Post('categories') createCategory(@Body() body: any) { return this.service.saveCategory(body); }
  @UseGuards(AuthGuard('jwt')) @Patch('categories/:id') updateCategory(@Param('id', ParseIntPipe) id: number, @Body() body: any) { return this.service.saveCategory(body, id); }
  @UseGuards(AuthGuard('jwt')) @Delete('categories/:id') deleteCategory(@Param('id', ParseIntPipe) id: number, @Request() req) { ensureCmsDeletePermission(req.user); return this.service.deleteCategory(id); }

  @UseGuards(AuthGuard('jwt')) @Post('tags') createTag(@Body() body: any) { return this.service.saveTag(body); }
  @UseGuards(AuthGuard('jwt')) @Patch('tags/:id') updateTag(@Param('id', ParseIntPipe) id: number, @Body() body: any) { return this.service.saveTag(body, id); }
  @UseGuards(AuthGuard('jwt')) @Delete('tags/:id') deleteTag(@Param('id', ParseIntPipe) id: number, @Request() req) { ensureCmsDeletePermission(req.user); return this.service.deleteTag(id); }

  @UseGuards(AuthGuard('jwt'))
  @Post('authors')
  @UseInterceptors(FileInterceptor('photo', { storage: diskStorage({
    destination: './uploads/blog',
    filename: (_req, file, cb) => cb(null, `author-${Date.now()}-${Math.round(Math.random()*1e9)}${extname(file.originalname)}`),
  }) }))
  async createAuthor(@Body() body: any, @UploadedFile() file?: Express.Multer.File) {
    if (file) await this.imageOptimizer.optimize(file);
    return this.service.saveAuthor(body, file?.filename || null);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('authors/:id')
  @UseInterceptors(FileInterceptor('photo', { storage: diskStorage({
    destination: './uploads/blog',
    filename: (_req, file, cb) => cb(null, `author-${Date.now()}-${Math.round(Math.random()*1e9)}${extname(file.originalname)}`),
  }) }))
  async updateAuthor(@Param('id', ParseIntPipe) id: number, @Body() body: any, @UploadedFile() file?: Express.Multer.File) {
    if (file) await this.imageOptimizer.optimize(file);
    return this.service.saveAuthor(body, file?.filename || null, id);
  }
  @UseGuards(AuthGuard('jwt')) @Delete('authors/:id') deleteAuthor(@Param('id', ParseIntPipe) id: number, @Request() req) { ensureCmsDeletePermission(req.user); return this.service.deleteAuthor(id); }
}
