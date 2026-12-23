// // // import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, ParseIntPipe, UploadedFile, Request, UseGuards } from '@nestjs/common';
// // // import { CmsBlogService } from './cms_blog.service';
// // // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // // import { FileInterceptor } from '@nestjs/platform-express';
// // // import { AuthGuard } from '@nestjs/passport';
// // // import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
// // // import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

// // // @Controller('cms-blog')
// // // export class CmsBlogController {
// // //   constructor(private readonly cmsBlogService: CmsBlogService,
// // //     private readonly imageOptimizer: ImageOptimizationService,
// // //   ) {}

// // //   // --- NEW: AUTO-SAVE ENDPOINT ---
// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Post('auto-save')
// // //   @UseInterceptors(FileInterceptor('image'))
// // //   async autoSave(
// // //     @Body() autoSaveDto: any,
// // //     @UploadedFile() file: Express.Multer.File,
// // //     @Request() req,
// // //   ) {

// // //     if (file) {
// // //   await this.imageOptimizer.optimize(file);
// // // }
// // //     const image = file ? file.filename : null;
// // //     return this.cmsBlogService.autoSave(autoSaveDto, image, req.user);
// // //   }
// // //   // -------------------------------

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Post()
// // //   @UseInterceptors(FileInterceptor('image'))
// // //   async create(
// // //     @Body() createCmsBlogDto: CreateCmsBlogDto,
// // //     @UploadedFile() file: Express.Multer.File,
// // //     @Request() req,
// // //   ) {

// // //     if (file) {
// // //   await this.imageOptimizer.optimize(file);
// // // }
// // //     const image = file ? file.filename : null;
// // //     return this.cmsBlogService.create(createCmsBlogDto, image, req.user);
// // //   }

// // //   @Get()
// // //   findAll() {
// // //     return this.cmsBlogService.findAll();
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Get('all')
// // //   findAllForCms() {
// // //     return this.cmsBlogService.findAllForCms();
// // //   }

// // //   @Get('route-list')
// // //   findAllRouteList() {
// // //     return this.cmsBlogService.findAllRouteList();
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Get(':id/versions')
// // //   async getVersions(@Param('id', ParseIntPipe) id: number) {
// // //     return this.cmsBlogService.getVersions(id);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Post(':id/restore/:versionId')
// // //   async restoreVersion(
// // //     @Param('id', ParseIntPipe) id: number,
// // //     @Param('versionId', ParseIntPipe) versionId: number,
// // //     @Request() req
// // //   ) {
// // //     return this.cmsBlogService.restoreVersion(id, versionId, req.user);
// // //   }

// // //   @Get(':id')
// // //   findOne(@Param('id') id: string) {
// // //     return this.cmsBlogService.findOne(+id);
// // //   }

// // //   @Get('blog-slug/:slug')
// // //   findOneBySlug(@Param('slug') slug: string) {
// // //     return this.cmsBlogService.findOneBySlug(slug);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Patch(':id')
// // //   @UseInterceptors(FileInterceptor('image'))
// // //   async update(
// // //     @Param('id', ParseIntPipe) id: number,
// // //     @Body() updateCmsBlogDto: UpdateCmsBlogDto,
// // //     @UploadedFile() file: Express.Multer.File,
// // //     @Request() req,
// // //   ) {

// // //     if (file) {
// // //   await this.imageOptimizer.optimize(file);
// // // }
// // //     const image = file ? file.filename : null;
// // //     return this.cmsBlogService.update(id, updateCmsBlogDto, image, req.user);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Patch('seo-content/:id')
// // //   async updateSeoContent(
// // //     @Param('id', ParseIntPipe) id: number,
// // //     @Body() seo_content: any,
// // //     @Request() req,
// // //   ) {
// // //     return this.cmsBlogService.updateSeoContent(id, seo_content, req.user);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Delete(':id')
// // //   remove(@Param('id') id: string, @Request() req) {
// // //     ensureCmsDeletePermission(req.user);
// // //     // return this.cmsBlogService.remove(+id);
// // //     return this.cmsBlogService.remove(+id, req.user);
// // //   }

// // //   @Get('category/:slug')
// // // findCategoryPosts(
// // //   @Param('slug') slug: string,
// // //   @Request() req
// // // ) {
// // //   return this.cmsBlogService.findCategoryPosts(
// // //     slug,
// // //     req.query?.page,
// // //     req.query?.limit
// // //   );
// // // }
// // // }




// // import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, ParseIntPipe, UploadedFile, Request, UseGuards } from '@nestjs/common';
// // import { CmsBlogService } from './cms_blog.service';
// // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // import { FileInterceptor } from '@nestjs/platform-express';
// // import { AuthGuard } from '@nestjs/passport';
// // import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
// // import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

// // @Controller('cms-blog')
// // export class CmsBlogController {
// //   constructor(private readonly cmsBlogService: CmsBlogService,
// //     private readonly imageOptimizer: ImageOptimizationService,
// //   ) {}

// //   // --- NEW: AUTO-SAVE ENDPOINT ---
// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('auto-save')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async autoSave(
// //     @Body() autoSaveDto: any,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Request() req,
// //   ) {

// //     if (file) {
// //   await this.imageOptimizer.optimize(file);
// // }
// //     const image = file ? file.filename : null;
// //     return this.cmsBlogService.autoSave(autoSaveDto, image, req.user);
// //   }
// //   // -------------------------------

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post()
// //   @UseInterceptors(FileInterceptor('image'))
// //   async create(
// //     @Body() createCmsBlogDto: CreateCmsBlogDto,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Request() req,
// //   ) {

// //     if (file) {
// //   await this.imageOptimizer.optimize(file);
// // }
// //     const image = file ? file.filename : null;
// //     return this.cmsBlogService.create(createCmsBlogDto, image, req.user);
// //   }

// //   @Get()
// //   findAll() {
// //     return this.cmsBlogService.findAll();
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Get('all')
// //   findAllForCms() {
// //     return this.cmsBlogService.findAllForCms();
// //   }

// //   @Get('route-list')
// //   findAllRouteList() {
// //     return this.cmsBlogService.findAllRouteList();
// //   }

// //   @Get('listing')
// //   findListingPage(@Request() req) {
// //     return this.cmsBlogService.findListingPage(req.query?.page);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Get('listing-config')
// //   getListingConfig() {
// //     return this.cmsBlogService.getListingConfig();
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('listing-config')
// //   saveListingConfig(@Body() body: any) {
// //     return this.cmsBlogService.saveListingConfig(body);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Get(':id/versions')
// //   async getVersions(@Param('id', ParseIntPipe) id: number) {
// //     return this.cmsBlogService.getVersions(id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post(':id/restore/:versionId')
// //   async restoreVersion(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Param('versionId', ParseIntPipe) versionId: number,
// //     @Request() req
// //   ) {
// //     return this.cmsBlogService.restoreVersion(id, versionId, req.user);
// //   }

// //   @Get(':id')
// //   findOne(@Param('id') id: string) {
// //     return this.cmsBlogService.findOne(+id);
// //   }

// //   @Get('blog-slug/:slug')
// //   findOneBySlug(@Param('slug') slug: string) {
// //     return this.cmsBlogService.findOneBySlug(slug);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch(':id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async update(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Body() updateCmsBlogDto: UpdateCmsBlogDto,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Request() req,
// //   ) {

// //     if (file) {
// //   await this.imageOptimizer.optimize(file);
// // }
// //     const image = file ? file.filename : null;
// //     return this.cmsBlogService.update(id, updateCmsBlogDto, image, req.user);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('seo-content/:id')
// //   async updateSeoContent(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Body() seo_content: any,
// //     @Request() req,
// //   ) {
// //     return this.cmsBlogService.updateSeoContent(id, seo_content, req.user);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Delete(':id')
// //   remove(@Param('id') id: string, @Request() req) {
// //     ensureCmsDeletePermission(req.user);
// //     // return this.cmsBlogService.remove(+id);
// //     return this.cmsBlogService.remove(+id, req.user);
// //   }

// //   @Get('category/:slug')
// // findCategoryPosts(
// //   @Param('slug') slug: string,
// //   @Request() req
// // ) {
// //   return this.cmsBlogService.findCategoryPosts(
// //     slug,
// //     req.query?.page,
// //     req.query?.limit
// //   );
// // }
// // }



// // import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, ParseIntPipe, UploadedFile, Request, UseGuards } from '@nestjs/common';
// // import { CmsBlogService } from './cms_blog.service';
// // import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// // import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// // import { FileInterceptor } from '@nestjs/platform-express';
// // import { AuthGuard } from '@nestjs/passport';
// // import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
// // import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

// // @Controller('cms-blog')
// // export class CmsBlogController {
// //   constructor(private readonly cmsBlogService: CmsBlogService,
// //     private readonly imageOptimizer: ImageOptimizationService,
// //   ) {}

// //   // --- NEW: AUTO-SAVE ENDPOINT ---
// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('auto-save')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async autoSave(
// //     @Body() autoSaveDto: any,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Request() req,
// //   ) {

// //     if (file) {
// //   await this.imageOptimizer.optimize(file);
// // }
// //     const image = file ? file.filename : null;
// //     return this.cmsBlogService.autoSave(autoSaveDto, image, req.user);
// //   }
// //   // -------------------------------

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post()
// //   @UseInterceptors(FileInterceptor('image'))
// //   async create(
// //     @Body() createCmsBlogDto: CreateCmsBlogDto,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Request() req,
// //   ) {

// //     if (file) {
// //   await this.imageOptimizer.optimize(file);
// // }
// //     const image = file ? file.filename : null;
// //     return this.cmsBlogService.create(createCmsBlogDto, image, req.user);
// //   }

// //   @Get()
// //   findAll() {
// //     return this.cmsBlogService.findAll();
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Get('all')
// //   findAllForCms() {
// //     return this.cmsBlogService.findAllForCms();
// //   }

// //   @Get('route-list')
// //   findAllRouteList() {
// //     return this.cmsBlogService.findAllRouteList();
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Get(':id/versions')
// //   async getVersions(@Param('id', ParseIntPipe) id: number) {
// //     return this.cmsBlogService.getVersions(id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post(':id/restore/:versionId')
// //   async restoreVersion(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Param('versionId', ParseIntPipe) versionId: number,
// //     @Request() req
// //   ) {
// //     return this.cmsBlogService.restoreVersion(id, versionId, req.user);
// //   }

// //   @Get(':id')
// //   findOne(@Param('id') id: string) {
// //     return this.cmsBlogService.findOne(+id);
// //   }

// //   @Get('blog-slug/:slug')
// //   findOneBySlug(@Param('slug') slug: string) {
// //     return this.cmsBlogService.findOneBySlug(slug);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch(':id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async update(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Body() updateCmsBlogDto: UpdateCmsBlogDto,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Request() req,
// //   ) {

// //     if (file) {
// //   await this.imageOptimizer.optimize(file);
// // }
// //     const image = file ? file.filename : null;
// //     return this.cmsBlogService.update(id, updateCmsBlogDto, image, req.user);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('seo-content/:id')
// //   async updateSeoContent(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Body() seo_content: any,
// //     @Request() req,
// //   ) {
// //     return this.cmsBlogService.updateSeoContent(id, seo_content, req.user);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Delete(':id')
// //   remove(@Param('id') id: string, @Request() req) {
// //     ensureCmsDeletePermission(req.user);
// //     // return this.cmsBlogService.remove(+id);
// //     return this.cmsBlogService.remove(+id, req.user);
// //   }

// //   @Get('category/:slug')
// // findCategoryPosts(
// //   @Param('slug') slug: string,
// //   @Request() req
// // ) {
// //   return this.cmsBlogService.findCategoryPosts(
// //     slug,
// //     req.query?.page,
// //     req.query?.limit
// //   );
// // }
// // }




// import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, ParseIntPipe, UploadedFile, Request, UseGuards } from '@nestjs/common';
// import { CmsBlogService } from './cms_blog.service';
// import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
// import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
// import { FileInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
// import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

// @Controller('cms-blog')
// export class CmsBlogController {
//   constructor(private readonly cmsBlogService: CmsBlogService,
//     private readonly imageOptimizer: ImageOptimizationService,
//   ) {}

//   // --- NEW: AUTO-SAVE ENDPOINT ---
//   @UseGuards(AuthGuard('jwt'))
//   @Post('auto-save')
//   @UseInterceptors(FileInterceptor('image'))
//   async autoSave(
//     @Body() autoSaveDto: any,
//     @UploadedFile() file: Express.Multer.File,
//     @Request() req,
//   ) {

//     if (file) {
//   await this.imageOptimizer.optimize(file);
// }
//     const image = file ? file.filename : null;
//     return this.cmsBlogService.autoSave(autoSaveDto, image, req.user);
//   }
//   // -------------------------------

//   @UseGuards(AuthGuard('jwt'))
//   @Post()
//   @UseInterceptors(FileInterceptor('image'))
//   async create(
//     @Body() createCmsBlogDto: CreateCmsBlogDto,
//     @UploadedFile() file: Express.Multer.File,
//     @Request() req,
//   ) {

//     if (file) {
//   await this.imageOptimizer.optimize(file);
// }
//     const image = file ? file.filename : null;
//     return this.cmsBlogService.create(createCmsBlogDto, image, req.user);
//   }

//   @Get()
//   findAll() {
//     return this.cmsBlogService.findAll();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Get('all')
//   findAllForCms() {
//     return this.cmsBlogService.findAllForCms();
//   }

//   @Get('route-list')
//   findAllRouteList() {
//     return this.cmsBlogService.findAllRouteList();
//   }

//   @Get('listing')
//   findListingPage(@Request() req) {
//     return this.cmsBlogService.findListingPage(req.query?.page);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Get('listing-config')
//   getListingConfig() {
//     return this.cmsBlogService.getListingConfig();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post('listing-config')
//   saveListingConfig(@Body() body: any) {
//     return this.cmsBlogService.saveListingConfig(body);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Get(':id/versions')
//   async getVersions(@Param('id', ParseIntPipe) id: number) {
//     return this.cmsBlogService.getVersions(id);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post(':id/restore/:versionId')
//   async restoreVersion(
//     @Param('id', ParseIntPipe) id: number,
//     @Param('versionId', ParseIntPipe) versionId: number,
//     @Request() req
//   ) {
//     return this.cmsBlogService.restoreVersion(id, versionId, req.user);
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.cmsBlogService.findOne(+id);
//   }

//   @Get('blog-slug/:slug')
//   findOneBySlug(@Param('slug') slug: string) {
//     return this.cmsBlogService.findOneBySlug(slug);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('bulk')
//   bulkAction(@Body() body: any, @Request() req) {
//     return this.cmsBlogService.bulkAction(body, req.user);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id')
//   @UseInterceptors(FileInterceptor('image'))
//   async update(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateCmsBlogDto: UpdateCmsBlogDto,
//     @UploadedFile() file: Express.Multer.File,
//     @Request() req,
//   ) {

//     if (file) {
//   await this.imageOptimizer.optimize(file);
// }
//     const image = file ? file.filename : null;
//     return this.cmsBlogService.update(id, updateCmsBlogDto, image, req.user);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('seo-content/:id')
//   async updateSeoContent(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() seo_content: any,
//     @Request() req,
//   ) {
//     return this.cmsBlogService.updateSeoContent(id, seo_content, req.user);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Delete(':id')
//   remove(@Param('id') id: string, @Request() req) {
//     ensureCmsDeletePermission(req.user);
//     // return this.cmsBlogService.remove(+id);
//     return this.cmsBlogService.remove(+id, req.user);
//   }

//   @Get('category/:slug')
// findCategoryPosts(
//   @Param('slug') slug: string,
//   @Request() req
// ) {
//   return this.cmsBlogService.findCategoryPosts(
//     slug,
//     req.query?.page,
//     req.query?.limit
//   );
// }
// }



import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, ParseIntPipe, UploadedFile, Request, UseGuards } from '@nestjs/common';
import { CmsBlogService } from './cms_blog.service';
import { CreateCmsBlogDto } from './dto/create-cms_blog.dto';
import { UpdateCmsBlogDto } from './dto/update-cms_blog.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

@Controller('cms-blog')
export class CmsBlogController {
  constructor(private readonly cmsBlogService: CmsBlogService,
    private readonly imageOptimizer: ImageOptimizationService,
  ) {}

  // --- NEW: AUTO-SAVE ENDPOINT ---
  @UseGuards(AuthGuard('jwt'))
  @Post('auto-save')
  @UseInterceptors(FileInterceptor('image'))
  async autoSave(
    @Body() autoSaveDto: any,
    @UploadedFile() file: Express.Multer.File,
    @Request() req,
  ) {

    if (file) {
  await this.imageOptimizer.optimize(file);
}
    const image = file ? file.filename : null;
    return this.cmsBlogService.autoSave(autoSaveDto, image, req.user);
  }
  // -------------------------------

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @UseInterceptors(FileInterceptor('image'))
  async create(
    @Body() createCmsBlogDto: CreateCmsBlogDto,
    @UploadedFile() file: Express.Multer.File,
    @Request() req,
  ) {

    if (file) {
  await this.imageOptimizer.optimize(file);
}
    const image = file ? file.filename : null;
    return this.cmsBlogService.create(createCmsBlogDto, image, req.user);
  }

  @Get()
  findAll() {
    return this.cmsBlogService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('all')
  findAllForCms() {
    return this.cmsBlogService.findAllForCms();
  }

  @Get('route-list')
  findAllRouteList() {
    return this.cmsBlogService.findAllRouteList();
  }

  @Get('listing')
  findListingPage(@Request() req) {
    return this.cmsBlogService.findListingPage(req.query?.page);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('listing-config')
  getListingConfig() {
    return this.cmsBlogService.getListingConfig();
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('listing-config')
  saveListingConfig(@Body() body: any) {
    return this.cmsBlogService.saveListingConfig(body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id/versions')
  async getVersions(@Param('id', ParseIntPipe) id: number) {
    return this.cmsBlogService.getVersions(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/duplicate')
  async duplicate(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.cmsBlogService.duplicate(id, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/restore/:versionId')
  async restoreVersion(
    @Param('id', ParseIntPipe) id: number,
    @Param('versionId', ParseIntPipe) versionId: number,
    @Request() req
  ) {
    return this.cmsBlogService.restoreVersion(id, versionId, req.user);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cmsBlogService.findOne(+id);
  }

  @Get('blog-slug/:slug')
  findOneBySlug(@Param('slug') slug: string) {
    return this.cmsBlogService.findOneBySlug(slug);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('bulk')
  bulkAction(@Body() body: any, @Request() req) {
    return this.cmsBlogService.bulkAction(body, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  @UseInterceptors(FileInterceptor('image'))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCmsBlogDto: UpdateCmsBlogDto,
    @UploadedFile() file: Express.Multer.File,
    @Request() req,
  ) {

    if (file) {
  await this.imageOptimizer.optimize(file);
}
    const image = file ? file.filename : null;
    return this.cmsBlogService.update(id, updateCmsBlogDto, image, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('seo-content/:id')
  async updateSeoContent(
    @Param('id', ParseIntPipe) id: number,
    @Body() seo_content: any,
    @Request() req,
  ) {
    return this.cmsBlogService.updateSeoContent(id, seo_content, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    ensureCmsDeletePermission(req.user);
    // return this.cmsBlogService.remove(+id);
    return this.cmsBlogService.remove(+id, req.user);
  }

  @Get('category/:slug')
findCategoryPosts(
  @Param('slug') slug: string,
  @Request() req
) {
  return this.cmsBlogService.findCategoryPosts(
    slug,
    req.query?.page,
    req.query?.limit
  );
}
}