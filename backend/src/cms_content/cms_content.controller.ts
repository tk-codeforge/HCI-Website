// // import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UploadedFiles, ParseIntPipe, Request, UseGuards } from '@nestjs/common';
// // import { CmsContentService } from './cms_content.service';
// // import { CreateCmsContentDto } from './dto/create-cms_content.dto';
// // import { UpdateCmsContentDto, UpdateJsonContentChildImageDto } from './dto/update-cms_content.dto';
// // import { PageType } from './entities/cms_content.entity';
// // import {AnyFilesInterceptor, FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
// // import { AuthGuard } from '@nestjs/passport';
// // import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// // @Controller('cms-content')
// // export class CmsContentController {
// //   constructor(private readonly cmsContentService: CmsContentService) {}

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post(':page_type')
// //   // 🌟 FIX: Allow both image and video fields during creation to prevent 400 error
// //   @UseInterceptors(FileFieldsInterceptor([
// //     { name: 'image', maxCount: 1 },
// //     { name: 'video', maxCount: 1 }
// //   ]))
// //   async create(
// //     @Param('page_type') page_type: PageType,
// //     @Body() createCmsContentDto: any, // Changed to any to accept dynamic video inject
// //     @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] },
// //   ) {
// //     const imagePath = files?.image?.[0]?.filename || files?.image?.[0]?.path || null;
    
// //     // Inject video path directly into the DTO so the service saves it into the JSON blob
// //     if (files?.video?.[0]) {
// //        createCmsContentDto.video = files.video[0].filename || files.video[0].path;
// //     }

// //     return this.cmsContentService.create(page_type, createCmsContentDto, imagePath);
// //   }

// //   @Get()
// //   findAll() {
// //     return this.cmsContentService.findAll();
// //   }

// //   @Get(':page_type')
// //   findOne(@Param('page_type') page_type: PageType) {
// //     return this.cmsContentService.findOne(page_type);
// //   }

// //   // @UseGuards(AuthGuard('jwt'))
// //   // @Patch(':id')
// //   // update(@Param('id') id: string, @Body() updateCmsContentDto: UpdateCmsContentDto) {
// //   //   return this.cmsContentService.update(+id, updateCmsContentDto);
// //   // }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch(':id')
// //   // 🌟 FIX: Added ParseIntPipe to strictly enforce number types on incoming params
// //   update(@Param('id', ParseIntPipe) id: number, @Body() updateCmsContentDto: UpdateCmsContentDto) {
// //     return this.cmsContentService.update(id, updateCmsContentDto);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// // @Patch('update-with-image/:id')
// // @UseInterceptors(
// //   FileFieldsInterceptor([
// //     { name: 'json_content[mid_image]', maxCount: 1 },
// //     { name: 'image', maxCount: 1 },
// //     { name: 'banner_image', maxCount: 1 },
// //     { name: 'video', maxCount: 1 },
// //     { name: 'icons', maxCount: 20 },
// //   ]),
// // )
// // async updateWithImage(
// //   @Param('id', ParseIntPipe) id: number,
// //   @Body() updateCmsContentDto: any,

// //   @UploadedFiles()
// //   files: {
// //     'json_content[mid_image]'?: Express.Multer.File[];
// //     image?: Express.Multer.File[];
// //     banner_image?: Express.Multer.File[];
// //     video?: Express.Multer.File[];
// //     icons?: Express.Multer.File[];
// //   },
// // ) {

// //   console.log('updateWithImage received files:', {
// //     hasImage: !!files?.image?.[0],
// //     imageFilename: files?.image?.[0]?.filename,
// //     hasIcons: !!files?.icons?.length,
// //     iconsCount: files?.icons?.length,
// //   });

// //   const imagePath =
// //     files?.['json_content[mid_image]']?.[0]?.filename ||
// //     files?.image?.[0]?.filename ||
// //     files?.['json_content[mid_image]']?.[0]?.path ||
// //     files?.image?.[0]?.path ||
// //     null;

// //   if (files?.video?.[0]) {
// //     updateCmsContentDto.video =
// //       files.video[0].filename ||
// //       files.video[0].path;
// //   }

// //   if (files?.banner_image?.[0]) {
// //   updateCmsContentDto.json_content = updateCmsContentDto.json_content || {};
// //   updateCmsContentDto.json_content.banner_image = files.banner_image[0].filename;
// // }

// //   const bannerImagePath = files?.banner_image?.[0]?.filename || files?.banner_image?.[0]?.path || null;

// //   return this.cmsContentService.updateWithImage(
// //     +id,
// //     updateCmsContentDto,
// //     imagePath,
// //     files?.icons || [],
// //   );
// // }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('update-json-child-image/:id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async updateJsonChildImage(
// //     @Param('id') id: number,
// //     @Body() updateCmsContentDto: UpdateJsonContentChildImageDto,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file?.path : null;
// //     return this.cmsContentService.updateJsonContentChildImage(+id, updateCmsContentDto, imagePath);
// //   }

// //   // 🌟 PRESERVED: Your live logic for mobile_banner_image is safely kept here!
// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('update-json-homepage-banner/:id')
// //   @UseInterceptors(FileFieldsInterceptor([
// //     { name: 'top_icon', maxCount: 1 },
// //     { name: 'banner_image', maxCount: 1 },
// //     { name: 'mobile_banner_image', maxCount: 1 },
// //   ]))
// //   async uploadFile(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Body() updateCmsContentDto: any,
// //     @UploadedFiles() files: { banner_image?: Express.Multer.File[], top_icon?: Express.Multer.File[], mobile_banner_image?: Express.Multer.File[] },
// //   ) {
// //     const topIconPath = files.top_icon ? files.top_icon[0].filename : null;
// //     const bannerImagePath = files.banner_image ? files.banner_image[0].filename : null;
// //     const mobileBannerImagePath = files.mobile_banner_image ? files.mobile_banner_image[0].filename : null;

// //     return this.cmsContentService.updateJsonContentHomepageBanner(id, updateCmsContentDto, topIconPath, bannerImagePath, mobileBannerImagePath);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('update-estimate-cards/:id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async updateEstimateCards(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Body() updateCmsContentDto: any,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file.filename : null;
// //     return this.cmsContentService.updateEstimateCards(id, updateCmsContentDto, imagePath);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('update-what-we-offer/:id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async updateWhatWeOffer(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Body() updateCmsContentDto: any,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file.filename : null;
// //     return this.cmsContentService.updateWhatWeOfferCards(id, updateCmsContentDto, imagePath);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// // @Patch('update-heading-description/:id')
// // @UseInterceptors(AnyFilesInterceptor())
// // async updateHeadingDescription(
// //   @Param('id', ParseIntPipe) id: number,
// //   @Body() dto: any,
// //   @UploadedFiles() files: Express.Multer.File[],
// // ) {
// //   return this.cmsContentService.updateHeadingDescription(id, dto, files || []);
// // }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Delete(':id')
// //   remove(@Param('id') id: string, @Request() req) {
// //     ensureCmsDeletePermission(req.user);
// //     return this.cmsContentService.remove(+id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// // @Patch('update-team-page-media/:id')
// // @UseInterceptors(FileFieldsInterceptor([
// //   { name: 'image', maxCount: 1 },
// //   { name: 'video', maxCount: 1 },
// // ]))
// // async updateTeamPageMedia(
// //   // @Param('id', ParseIntPipe) id: number,
// //   @Param('id') idParam: string,
// //   @Body() dto: any,
// //   @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] },
// // ) {
// //   const id = /^\d+$/.test(idParam) ? parseInt(idParam, 10) : null;
// //   const imagePath = files?.image?.[0]?.filename || null;
// //   const videoPath = files?.video?.[0]?.filename || null;
// //   return this.cmsContentService.updateTeamPageMedia(id, dto, imagePath, videoPath);
// // }

// // @UseGuards(AuthGuard('jwt'))
// //   @Patch('update-page-content/:id')
// //   @UseInterceptors(FileInterceptor('form_image'))
// //   async updatePageContent(
// //     @Param('id', ParseIntPipe) id: number,
// //     @Body() updateDto: any,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const formImagePath = file ? file.filename : null;
// //     return this.cmsContentService.updatePageContent(id, updateDto, formImagePath);
// //   }
// // }




// import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UploadedFiles, ParseIntPipe, Request, UseGuards } from '@nestjs/common';
// import { CmsContentService } from './cms_content.service';
// import { CreateCmsContentDto } from './dto/create-cms_content.dto';
// import { UpdateCmsContentDto, UpdateJsonContentChildImageDto } from './dto/update-cms_content.dto';
// import { PageType } from './entities/cms_content.entity';
// import {AnyFilesInterceptor, FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
// import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';

// @Controller('cms-content')
// export class CmsContentController {
//   constructor(
//     private readonly cmsContentService: CmsContentService,
//     private readonly imageOptimizer: ImageOptimizationService,
//   ) {}

//   @UseGuards(AuthGuard('jwt'))
//   @Post(':page_type')
//   // 🌟 FIX: Allow both image and video fields during creation to prevent 400 error
//   @UseInterceptors(FileFieldsInterceptor([
//     { name: 'image', maxCount: 1 },
//     { name: 'video', maxCount: 1 }
//   ]))
//   async create(
//     @Param('page_type') page_type: PageType,
//     @Body() createCmsContentDto: any, // Changed to any to accept dynamic video inject
//     @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] },
//   ) {
//     if (files?.image?.[0]?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(files.image[0]);
//     }
//     const imagePath = files?.image?.[0]?.filename || files?.image?.[0]?.path || null;
    
//     // Inject video path directly into the DTO so the service saves it into the JSON blob
//     if (files?.video?.[0]) {
//        createCmsContentDto.video = files.video[0].filename || files.video[0].path;
//     }

//     return this.cmsContentService.create(page_type, createCmsContentDto, imagePath);
//   }

//   @Get()
//   findAll() {
//     return this.cmsContentService.findAll();
//   }

//   @Get(':page_type')
//   findOne(@Param('page_type') page_type: PageType) {
//     return this.cmsContentService.findOne(page_type);
//   }

//   // @UseGuards(AuthGuard('jwt'))
//   // @Patch(':id')
//   // update(@Param('id') id: string, @Body() updateCmsContentDto: UpdateCmsContentDto) {
//   //   return this.cmsContentService.update(+id, updateCmsContentDto);
//   // }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id')
//   // 🌟 FIX: Added ParseIntPipe to strictly enforce number types on incoming params
//   update(@Param('id', ParseIntPipe) id: number, @Body() updateCmsContentDto: UpdateCmsContentDto) {
//     return this.cmsContentService.update(id, updateCmsContentDto);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('update-with-image/:id')
// @UseInterceptors(
//   FileFieldsInterceptor([
//     { name: 'json_content[mid_image]', maxCount: 1 },
//     { name: 'image', maxCount: 1 },
//     { name: 'banner_image', maxCount: 1 },
//     { name: 'video', maxCount: 1 },
//     { name: 'icons', maxCount: 20 },
//   ]),
// )
// async updateWithImage(
//   @Param('id', ParseIntPipe) id: number,
//   @Body() updateCmsContentDto: any,

//   @UploadedFiles()
//   files: {
//     'json_content[mid_image]'?: Express.Multer.File[];
//     image?: Express.Multer.File[];
//     banner_image?: Express.Multer.File[];
//     video?: Express.Multer.File[];
//     icons?: Express.Multer.File[];
//   },
// ) {
//   const uploadedImages = [
//     ...(files?.['json_content[mid_image]'] ?? []),
//     ...(files?.image ?? []),
//     ...(files?.banner_image ?? []),
//     ...(files?.icons ?? []),
//   ].filter((file) => file.mimetype?.startsWith('image/'));

//   await Promise.all(uploadedImages.map((file) => this.imageOptimizer.optimize(file)));

//   console.log('updateWithImage received files:', {
//     hasImage: !!files?.image?.[0],
//     imageFilename: files?.image?.[0]?.filename,
//     hasIcons: !!files?.icons?.length,
//     iconsCount: files?.icons?.length,
//   });

//   const imagePath =
//     files?.['json_content[mid_image]']?.[0]?.filename ||
//     files?.image?.[0]?.filename ||
//     files?.['json_content[mid_image]']?.[0]?.path ||
//     files?.image?.[0]?.path ||
//     null;

//   if (files?.video?.[0]) {
//     updateCmsContentDto.video =
//       files.video[0].filename ||
//       files.video[0].path;
//   }

//   if (files?.banner_image?.[0]) {
//   updateCmsContentDto.json_content = updateCmsContentDto.json_content || {};
//   updateCmsContentDto.json_content.banner_image = files.banner_image[0].filename;
// }

//   const bannerImagePath = files?.banner_image?.[0]?.filename || files?.banner_image?.[0]?.path || null;

//   return this.cmsContentService.updateWithImage(
//     +id,
//     updateCmsContentDto,
//     imagePath,
//     files?.icons || [],
//   );
// }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-json-child-image/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateJsonChildImage(
//     @Param('id') id: number,
//     @Body() updateCmsContentDto: UpdateJsonContentChildImageDto,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file?.path : null;
//     return this.cmsContentService.updateJsonContentChildImage(+id, updateCmsContentDto, imagePath);
//   }

//   // 🌟 PRESERVED: Your live logic for mobile_banner_image is safely kept here!
//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-json-homepage-banner/:id')
//   @UseInterceptors(FileFieldsInterceptor([
//     { name: 'top_icon', maxCount: 1 },
//     { name: 'banner_image', maxCount: 1 },
//     { name: 'mobile_banner_image', maxCount: 1 },
//   ]))
//   async uploadFile(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateCmsContentDto: any,
//     @UploadedFiles() files: { banner_image?: Express.Multer.File[], top_icon?: Express.Multer.File[], mobile_banner_image?: Express.Multer.File[] },
//   ) {
//     const uploadedImages = [
//       ...(files?.top_icon ?? []),
//       ...(files?.banner_image ?? []),
//       ...(files?.mobile_banner_image ?? []),
//     ];
//     await Promise.all(uploadedImages.map((file) => this.imageOptimizer.optimize(file)));

//     const topIconPath = files.top_icon ? files.top_icon[0].filename : null;
//     const bannerImagePath = files.banner_image ? files.banner_image[0].filename : null;
//     const mobileBannerImagePath = files.mobile_banner_image ? files.mobile_banner_image[0].filename : null;

//     return this.cmsContentService.updateJsonContentHomepageBanner(id, updateCmsContentDto, topIconPath, bannerImagePath, mobileBannerImagePath);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-estimate-cards/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateEstimateCards(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateCmsContentDto: any,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file.filename : null;
//     return this.cmsContentService.updateEstimateCards(id, updateCmsContentDto, imagePath);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-what-we-offer/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateWhatWeOffer(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateCmsContentDto: any,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file.filename : null;
//     return this.cmsContentService.updateWhatWeOfferCards(id, updateCmsContentDto, imagePath);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('update-heading-description/:id')
// @UseInterceptors(AnyFilesInterceptor())
// async updateHeadingDescription(
//   @Param('id', ParseIntPipe) id: number,
//   @Body() dto: any,
//   @UploadedFiles() files: Express.Multer.File[],
// ) {
//   const uploadedImages = (files || []).filter((file) => file.mimetype?.startsWith('image/'));
//   await Promise.all(uploadedImages.map((file) => this.imageOptimizer.optimize(file)));
//   return this.cmsContentService.updateHeadingDescription(id, dto, files || []);
// }

//   @UseGuards(AuthGuard('jwt'))
//   @Delete(':id')
//   remove(@Param('id') id: string, @Request() req) {
//     ensureCmsDeletePermission(req.user);
//     return this.cmsContentService.remove(+id);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('update-team-page-media/:id')
// @UseInterceptors(FileFieldsInterceptor([
//   { name: 'image', maxCount: 1 },
//   { name: 'video', maxCount: 1 },
// ]))
// async updateTeamPageMedia(
//   // @Param('id', ParseIntPipe) id: number,
//   @Param('id') idParam: string,
//   @Body() dto: any,
//   @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] },
// ) {
//   if (files?.image?.[0]?.mimetype?.startsWith('image/')) {
//     await this.imageOptimizer.optimize(files.image[0]);
//   }
//   const id = /^\d+$/.test(idParam) ? parseInt(idParam, 10) : null;
//   const imagePath = files?.image?.[0]?.filename || null;
//   const videoPath = files?.video?.[0]?.filename || null;
//   return this.cmsContentService.updateTeamPageMedia(id, dto, imagePath, videoPath);
// }

// @UseGuards(AuthGuard('jwt'))
//   @Patch('update-page-content/:id')
//   @UseInterceptors(FileInterceptor('form_image'))
//   async updatePageContent(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateDto: any,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const formImagePath = file ? file.filename : null;
//     return this.cmsContentService.updatePageContent(id, updateDto, formImagePath);
//   }
// }




// import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UploadedFiles, ParseIntPipe, Request, UseGuards } from '@nestjs/common';
// import { CmsContentService } from './cms_content.service';
// import { CreateCmsContentDto } from './dto/create-cms_content.dto';
// import { UpdateCmsContentDto, UpdateJsonContentChildImageDto } from './dto/update-cms_content.dto';
// import { PageType } from './entities/cms_content.entity';
// import {AnyFilesInterceptor, FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// @Controller('cms-content')
// export class CmsContentController {
//   constructor(private readonly cmsContentService: CmsContentService) {}

//   @UseGuards(AuthGuard('jwt'))
//   @Post(':page_type')
//   // 🌟 FIX: Allow both image and video fields during creation to prevent 400 error
//   @UseInterceptors(FileFieldsInterceptor([
//     { name: 'image', maxCount: 1 },
//     { name: 'video', maxCount: 1 }
//   ]))
//   async create(
//     @Param('page_type') page_type: PageType,
//     @Body() createCmsContentDto: any, // Changed to any to accept dynamic video inject
//     @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] },
//   ) {
//     const imagePath = files?.image?.[0]?.filename || files?.image?.[0]?.path || null;
    
//     // Inject video path directly into the DTO so the service saves it into the JSON blob
//     if (files?.video?.[0]) {
//        createCmsContentDto.video = files.video[0].filename || files.video[0].path;
//     }

//     return this.cmsContentService.create(page_type, createCmsContentDto, imagePath);
//   }

//   @Get()
//   findAll() {
//     return this.cmsContentService.findAll();
//   }

//   @Get(':page_type')
//   findOne(@Param('page_type') page_type: PageType) {
//     return this.cmsContentService.findOne(page_type);
//   }

//   // @UseGuards(AuthGuard('jwt'))
//   // @Patch(':id')
//   // update(@Param('id') id: string, @Body() updateCmsContentDto: UpdateCmsContentDto) {
//   //   return this.cmsContentService.update(+id, updateCmsContentDto);
//   // }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id')
//   // 🌟 FIX: Added ParseIntPipe to strictly enforce number types on incoming params
//   update(@Param('id', ParseIntPipe) id: number, @Body() updateCmsContentDto: UpdateCmsContentDto) {
//     return this.cmsContentService.update(id, updateCmsContentDto);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('update-with-image/:id')
// @UseInterceptors(
//   FileFieldsInterceptor([
//     { name: 'json_content[mid_image]', maxCount: 1 },
//     { name: 'image', maxCount: 1 },
//     { name: 'banner_image', maxCount: 1 },
//     { name: 'video', maxCount: 1 },
//     { name: 'icons', maxCount: 20 },
//   ]),
// )
// async updateWithImage(
//   @Param('id', ParseIntPipe) id: number,
//   @Body() updateCmsContentDto: any,

//   @UploadedFiles()
//   files: {
//     'json_content[mid_image]'?: Express.Multer.File[];
//     image?: Express.Multer.File[];
//     banner_image?: Express.Multer.File[];
//     video?: Express.Multer.File[];
//     icons?: Express.Multer.File[];
//   },
// ) {

//   console.log('updateWithImage received files:', {
//     hasImage: !!files?.image?.[0],
//     imageFilename: files?.image?.[0]?.filename,
//     hasIcons: !!files?.icons?.length,
//     iconsCount: files?.icons?.length,
//   });

//   const imagePath =
//     files?.['json_content[mid_image]']?.[0]?.filename ||
//     files?.image?.[0]?.filename ||
//     files?.['json_content[mid_image]']?.[0]?.path ||
//     files?.image?.[0]?.path ||
//     null;

//   if (files?.video?.[0]) {
//     updateCmsContentDto.video =
//       files.video[0].filename ||
//       files.video[0].path;
//   }

//   if (files?.banner_image?.[0]) {
//   updateCmsContentDto.json_content = updateCmsContentDto.json_content || {};
//   updateCmsContentDto.json_content.banner_image = files.banner_image[0].filename;
// }

//   const bannerImagePath = files?.banner_image?.[0]?.filename || files?.banner_image?.[0]?.path || null;

//   return this.cmsContentService.updateWithImage(
//     +id,
//     updateCmsContentDto,
//     imagePath,
//     files?.icons || [],
//   );
// }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-json-child-image/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateJsonChildImage(
//     @Param('id') id: number,
//     @Body() updateCmsContentDto: UpdateJsonContentChildImageDto,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     const imagePath = file ? file?.path : null;
//     return this.cmsContentService.updateJsonContentChildImage(+id, updateCmsContentDto, imagePath);
//   }

//   // 🌟 PRESERVED: Your live logic for mobile_banner_image is safely kept here!
//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-json-homepage-banner/:id')
//   @UseInterceptors(FileFieldsInterceptor([
//     { name: 'top_icon', maxCount: 1 },
//     { name: 'banner_image', maxCount: 1 },
//     { name: 'mobile_banner_image', maxCount: 1 },
//   ]))
//   async uploadFile(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateCmsContentDto: any,
//     @UploadedFiles() files: { banner_image?: Express.Multer.File[], top_icon?: Express.Multer.File[], mobile_banner_image?: Express.Multer.File[] },
//   ) {
//     const topIconPath = files.top_icon ? files.top_icon[0].filename : null;
//     const bannerImagePath = files.banner_image ? files.banner_image[0].filename : null;
//     const mobileBannerImagePath = files.mobile_banner_image ? files.mobile_banner_image[0].filename : null;

//     return this.cmsContentService.updateJsonContentHomepageBanner(id, updateCmsContentDto, topIconPath, bannerImagePath, mobileBannerImagePath);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-estimate-cards/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateEstimateCards(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateCmsContentDto: any,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     const imagePath = file ? file.filename : null;
//     return this.cmsContentService.updateEstimateCards(id, updateCmsContentDto, imagePath);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-what-we-offer/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateWhatWeOffer(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateCmsContentDto: any,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     const imagePath = file ? file.filename : null;
//     return this.cmsContentService.updateWhatWeOfferCards(id, updateCmsContentDto, imagePath);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('update-heading-description/:id')
// @UseInterceptors(AnyFilesInterceptor())
// async updateHeadingDescription(
//   @Param('id', ParseIntPipe) id: number,
//   @Body() dto: any,
//   @UploadedFiles() files: Express.Multer.File[],
// ) {
//   return this.cmsContentService.updateHeadingDescription(id, dto, files || []);
// }

//   @UseGuards(AuthGuard('jwt'))
//   @Delete(':id')
//   remove(@Param('id') id: string, @Request() req) {
//     ensureCmsDeletePermission(req.user);
//     return this.cmsContentService.remove(+id);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('update-team-page-media/:id')
// @UseInterceptors(FileFieldsInterceptor([
//   { name: 'image', maxCount: 1 },
//   { name: 'video', maxCount: 1 },
// ]))
// async updateTeamPageMedia(
//   // @Param('id', ParseIntPipe) id: number,
//   @Param('id') idParam: string,
//   @Body() dto: any,
//   @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[] },
// ) {
//   const id = /^\d+$/.test(idParam) ? parseInt(idParam, 10) : null;
//   const imagePath = files?.image?.[0]?.filename || null;
//   const videoPath = files?.video?.[0]?.filename || null;
//   return this.cmsContentService.updateTeamPageMedia(id, dto, imagePath, videoPath);
// }

// @UseGuards(AuthGuard('jwt'))
//   @Patch('update-page-content/:id')
//   @UseInterceptors(FileInterceptor('form_image'))
//   async updatePageContent(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updateDto: any,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     const formImagePath = file ? file.filename : null;
//     return this.cmsContentService.updatePageContent(id, updateDto, formImagePath);
//   }
// }




import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UploadedFiles, ParseIntPipe, Request, UseGuards } from '@nestjs/common';
import { CmsContentService } from './cms_content.service';
import { CreateCmsContentDto } from './dto/create-cms_content.dto';
import { UpdateCmsContentDto, UpdateJsonContentChildImageDto } from './dto/update-cms_content.dto';
import { PageType } from './entities/cms_content.entity';
import {AnyFilesInterceptor, FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';
import { assertValidVideoUpload } from '../common/video-upload/video-upload.util';

@Controller('cms-content')
export class CmsContentController {
  constructor(
    private readonly cmsContentService: CmsContentService,
    private readonly imageOptimizer: ImageOptimizationService,
  ) {}

  @UseGuards(AuthGuard('jwt'))
  @Post(':page_type')
  // 🌟 FIX: Allow both image and video fields during creation to prevent 400 error
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'image', maxCount: 1 },
    { name: 'video', maxCount: 1 },
    { name: 'video_poster', maxCount: 1 }
  ]))
  async create(
    @Param('page_type') page_type: PageType,
    @Body() createCmsContentDto: any, // Changed to any to accept dynamic video inject
    @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[], video_poster?: Express.Multer.File[] },
  ) {
    // Task 32: MP4/WebM only, max 10 MB
    assertValidVideoUpload(files?.video?.[0], [files?.image?.[0], files?.video_poster?.[0]]);

    if (files?.image?.[0]?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(files.image[0]);
    }
    const imagePath = files?.image?.[0]?.filename || files?.image?.[0]?.path || null;
    
    // Inject video path directly into the DTO so the service saves it into the JSON blob
    if (files?.video?.[0]) {
       createCmsContentDto.video = files.video[0].filename || files.video[0].path;
    }
    if (files?.video_poster?.[0]) {
       createCmsContentDto.videoPoster = files.video_poster[0].filename || files.video_poster[0].path;
    }

    return this.cmsContentService.create(page_type, createCmsContentDto, imagePath);
  }

  @Get()
  findAll() {
    return this.cmsContentService.findAll();
  }

  @Get(':page_type')
  findOne(@Param('page_type') page_type: PageType) {
    return this.cmsContentService.findOne(page_type);
  }

  // @UseGuards(AuthGuard('jwt'))
  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateCmsContentDto: UpdateCmsContentDto) {
  //   return this.cmsContentService.update(+id, updateCmsContentDto);
  // }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  // 🌟 FIX: Added ParseIntPipe to strictly enforce number types on incoming params
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCmsContentDto: UpdateCmsContentDto) {
    return this.cmsContentService.update(id, updateCmsContentDto);
  }

  @UseGuards(AuthGuard('jwt'))
@Patch('update-with-image/:id')
@UseInterceptors(
  FileFieldsInterceptor([
    { name: 'json_content[mid_image]', maxCount: 1 },
    { name: 'image', maxCount: 1 },
    { name: 'banner_image', maxCount: 1 },
    { name: 'video', maxCount: 1 },
    { name: 'video_poster', maxCount: 1 },
    { name: 'icons', maxCount: 20 },
  ]),
)
async updateWithImage(
  @Param('id', ParseIntPipe) id: number,
  @Body() updateCmsContentDto: any,

  @UploadedFiles()
  files: {
    'json_content[mid_image]'?: Express.Multer.File[];
    image?: Express.Multer.File[];
    banner_image?: Express.Multer.File[];
    video?: Express.Multer.File[];
    video_poster?: Express.Multer.File[];
    icons?: Express.Multer.File[];
  },
) {
  // Task 32: MP4/WebM only, max 10 MB
  assertValidVideoUpload(files?.video?.[0], [
    files?.video_poster?.[0],
    files?.image?.[0],
    files?.banner_image?.[0],
    ...(files?.icons ?? []),
  ]);

  const uploadedImages = [
    ...(files?.['json_content[mid_image]'] ?? []),
    ...(files?.image ?? []),
    ...(files?.banner_image ?? []),
    ...(files?.icons ?? []),
  ].filter((file) => file.mimetype?.startsWith('image/'));

  await Promise.all(uploadedImages.map((file) => this.imageOptimizer.optimize(file)));

  console.log('updateWithImage received files:', {
    hasImage: !!files?.image?.[0],
    imageFilename: files?.image?.[0]?.filename,
    hasIcons: !!files?.icons?.length,
    iconsCount: files?.icons?.length,
  });

  const imagePath =
    files?.['json_content[mid_image]']?.[0]?.filename ||
    files?.image?.[0]?.filename ||
    files?.['json_content[mid_image]']?.[0]?.path ||
    files?.image?.[0]?.path ||
    null;

  if (files?.video?.[0]) {
    updateCmsContentDto.video =
      files.video[0].filename ||
      files.video[0].path;
  }

  if (files?.video_poster?.[0]) {
    updateCmsContentDto.video_poster =
      files.video_poster[0].filename ||
      files.video_poster[0].path;
  }

  if (files?.banner_image?.[0]) {
  updateCmsContentDto.json_content = updateCmsContentDto.json_content || {};
  updateCmsContentDto.json_content.banner_image = files.banner_image[0].filename;
}

  const bannerImagePath = files?.banner_image?.[0]?.filename || files?.banner_image?.[0]?.path || null;

  return this.cmsContentService.updateWithImage(
    +id,
    updateCmsContentDto,
    imagePath,
    files?.icons || [],
  );
}

  @UseGuards(AuthGuard('jwt'))
  @Patch('update-json-child-image/:id')
  @UseInterceptors(FileInterceptor('image'))
  async updateJsonChildImage(
    @Param('id') id: number,
    @Body() updateCmsContentDto: UpdateJsonContentChildImageDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    const imagePath = file ? file?.path : null;
    return this.cmsContentService.updateJsonContentChildImage(+id, updateCmsContentDto, imagePath);
  }

  // 🌟 PRESERVED: Your live logic for mobile_banner_image is safely kept here!
  @UseGuards(AuthGuard('jwt'))
  @Patch('update-json-homepage-banner/:id')
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'top_icon', maxCount: 1 },
    { name: 'banner_image', maxCount: 1 },
    { name: 'mobile_banner_image', maxCount: 1 },
  ]))
  async uploadFile(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCmsContentDto: any,
    @UploadedFiles() files: { banner_image?: Express.Multer.File[], top_icon?: Express.Multer.File[], mobile_banner_image?: Express.Multer.File[] },
  ) {
    const uploadedImages = [
      ...(files?.top_icon ?? []),
      ...(files?.banner_image ?? []),
      ...(files?.mobile_banner_image ?? []),
    ];
    await Promise.all(uploadedImages.map((file) => this.imageOptimizer.optimize(file)));

    const topIconPath = files.top_icon ? files.top_icon[0].filename : null;
    const bannerImagePath = files.banner_image ? files.banner_image[0].filename : null;
    const mobileBannerImagePath = files.mobile_banner_image ? files.mobile_banner_image[0].filename : null;

    return this.cmsContentService.updateJsonContentHomepageBanner(id, updateCmsContentDto, topIconPath, bannerImagePath, mobileBannerImagePath);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update-estimate-cards/:id')
  @UseInterceptors(FileInterceptor('image'))
  async updateEstimateCards(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCmsContentDto: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    const imagePath = file ? file.filename : null;
    return this.cmsContentService.updateEstimateCards(id, updateCmsContentDto, imagePath);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update-what-we-offer/:id')
  @UseInterceptors(FileInterceptor('image'))
  async updateWhatWeOffer(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCmsContentDto: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    const imagePath = file ? file.filename : null;
    return this.cmsContentService.updateWhatWeOfferCards(id, updateCmsContentDto, imagePath);
  }

  @UseGuards(AuthGuard('jwt'))
@Patch('update-heading-description/:id')
@UseInterceptors(AnyFilesInterceptor())
async updateHeadingDescription(
  @Param('id', ParseIntPipe) id: number,
  @Body() dto: any,
  @UploadedFiles() files: Express.Multer.File[],
) {
  const uploadedImages = (files || []).filter((file) => file.mimetype?.startsWith('image/'));
  await Promise.all(uploadedImages.map((file) => this.imageOptimizer.optimize(file)));
  return this.cmsContentService.updateHeadingDescription(id, dto, files || []);
}

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.cmsContentService.remove(+id);
  }

  @UseGuards(AuthGuard('jwt'))
@Patch('update-team-page-media/:id')
@UseInterceptors(FileFieldsInterceptor([
  { name: 'image', maxCount: 1 },
  { name: 'video', maxCount: 1 },
  { name: 'poster', maxCount: 1 },
]))
async updateTeamPageMedia(
  // @Param('id', ParseIntPipe) id: number,
  @Param('id') idParam: string,
  @Body() dto: any,
  @UploadedFiles() files: { image?: Express.Multer.File[], video?: Express.Multer.File[], poster?: Express.Multer.File[] },
) {
  // Task 32: MP4/WebM only, max 10 MB
  assertValidVideoUpload(files?.video?.[0], [files?.image?.[0], files?.poster?.[0]]);

  if (files?.image?.[0]?.mimetype?.startsWith('image/')) {
    await this.imageOptimizer.optimize(files.image[0]);
  }
  const id = /^\d+$/.test(idParam) ? parseInt(idParam, 10) : null;
  const imagePath = files?.image?.[0]?.filename || null;
  const videoPath = files?.video?.[0]?.filename || null;
  const posterPath = files?.poster?.[0]?.filename || null;
  return this.cmsContentService.updateTeamPageMedia(id, dto, imagePath, videoPath, posterPath);
}

@UseGuards(AuthGuard('jwt'))
  @Patch('update-page-content/:id')
  @UseInterceptors(FileInterceptor('form_image'))
  async updatePageContent(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    const formImagePath = file ? file.filename : null;
    return this.cmsContentService.updatePageContent(id, updateDto, formImagePath);
  }
}
