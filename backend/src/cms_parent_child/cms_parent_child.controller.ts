// // // import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Request, UseGuards } from '@nestjs/common';
// // // import { CmsParentChildService } from './cms_parent_child.service';
// // // import { MediaLibraryDeleteService } from './media-library-delete.service';
// // // import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// // // import { UpdateCmsParentChildDto } from './dto/update-cms_parent_child.dto';
// // // import { PageType } from './entities/cms_parent_child.entity';
// // // import { FileInterceptor } from '@nestjs/platform-express';
// // // import { AuthGuard } from '@nestjs/passport';
// // // import { RolesGuard } from '../auth/guards/roles.guard';
// // // import { Roles } from '../auth/decorators/roles.decorator';
// // // import { Role } from '../auth/enums/role.enum';
// // // import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// // // import { diskStorage } from 'multer';
// // // import * as fs from 'node:fs';
// // // import * as path from 'node:path';
// // // import { getUploadsRoot } from '../common/utils/uploads-path';

// // // import { Query, StreamableFile } from '@nestjs/common';
// // // import { createReadStream } from 'node:fs';

// // // const mediaLibraryStorage = diskStorage({
// // //   destination: (req, file, cb) => {
// // //     try {
// // //       const uploadDir = path.join(
// // //         getUploadsRoot(),
// // //         'parent-child',
// // //       );

// // //       fs.mkdirSync(uploadDir, { recursive: true });

// // //       cb(null, uploadDir);
// // //     } catch (error) {
// // //       cb(error as Error, '');
// // //     }
// // //   },

// // //   filename: (req, file, cb) => {
// // //     try {
// // //       const uploadDir = path.join(
// // //         getUploadsRoot(),
// // //         'parent-child',
// // //       );

// // //       fs.mkdirSync(uploadDir, { recursive: true });

// // //       const extension = path.extname(file.originalname).toLowerCase();

// // //       const originalName = path.basename(
// // //         file.originalname,
// // //         path.extname(file.originalname),
// // //       );

// // //       const safeName = originalName
// // //         .normalize('NFKD')
// // //         .replace(/[\u0300-\u036f]/g, '')
// // //         .replace(/&/g, ' and ')
// // //         .replace(/[^a-zA-Z0-9]+/g, '-')
// // //         .replace(/^-+|-+$/g, '')
// // //         .toLowerCase() || 'image';

// // //       let filename = `${safeName}${extension}`;
// // //       let counter = 2;

// // //       while (fs.existsSync(path.join(uploadDir, filename))) {
// // //         filename = `${safeName}-${counter}${extension}`;
// // //         counter++;
// // //       }

// // //       cb(null, filename);
// // //     } catch (error) {
// // //       cb(error as Error, '');
// // //     }
// // //   },
// // // });

// // // @Controller('cms-parent-child')
// // // export class CmsParentChildController {
// // //   constructor(
// // //     private readonly cmsParentChildService: CmsParentChildService,
// // //     private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
// // //   ) {}

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Post('upload-image')
// // //   // @UseInterceptors(FileInterceptor('image'))

// // //   @UseInterceptors(
// // //   FileInterceptor('image', {
// // //     storage: mediaLibraryStorage,
// // //   }),
// // // )
// // //   uploadImageOnly(
// // //     @UploadedFile() file: Express.Multer.File,
// // //     @Body('alt_text') altText: string,
// // //     @Body('title') title: string,
// // // @Body('description') description: string,
// // //   ) {
// // //     if (!file) {
// // //       throw new BadRequestException('No file uploaded');
// // //     }

// // //     return this.cmsParentChildService.uploadMedia(
// // //   file,
// // //   altText,
// // //   title,
// // //   description,
// // // );
// // //   }

// // //   @Get('clone-gurugram-to-noida')
// // //   cloneDataToNoida() {
// // //     return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
// // //   }

// // //   // Media Library endpoints.
// // //   @Get('media-library')
// // //   getMediaLibrary() {
// // //     return this.cmsParentChildService.getAllMedia();
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Patch('media-library/:filename/alt')
// // //   updateMediaAlt(
// // //     @Param('filename') targetFilename: string,
// // //     @Body('alt_text') altText: string,
// // //     @Body('folder') folder?: string,
// // //   ) {
// // //     return this.cmsParentChildService.updateMediaAlt(targetFilename, altText, folder);
// // //   }

// // //   @Get('media-library/alt-map')
// // //   getAltMap() {
// // //     return this.cmsParentChildService.getAltMap();
// // //   }

// // //   // Permanent media deletion is restricted to Admin role on the server.
// // //   // The folder is supplied separately because filenames may repeat in
// // //   // different upload folders.
// // //   @UseGuards(AuthGuard('jwt'), RolesGuard)
// // //   @Roles(Role.Admin)
// // //   @Delete('media-library/:filename')
// // //   deleteMedia(
// // //     @Param('filename') filename: string,
// // //     @Body('folder') folder?: string,
// // //   ) {
// // //     return this.mediaLibraryDeleteService.deleteMedia(filename, folder);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Post('replace-image/:filename')
// // //   @UseInterceptors(FileInterceptor('image'))
// // //   replaceImage(
// // //     @Param('filename') targetFilename: string,
// // //     @UploadedFile() file: Express.Multer.File,
// // //     @Body('alt_text') altText?: string,
// // //     @Body('folder') folder?: string,
// // //   ) {
// // //     if (!file) {
// // //       throw new BadRequestException('No new file uploaded for replacement');
// // //     }
// // //     return this.cmsParentChildService.replaceExistingImage(targetFilename, file, altText, folder);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Post()
// // //   @UseInterceptors(FileInterceptor('image'))
// // //   async create(
// // //     @Body() createCmsParentChildDto: CreateCmsParentChildDto,
// // //     @UploadedFile() file: Express.Multer.File,
// // //   ) {
// // //     const imagePath = file ? file.path : null;
// // //     const createData = {
// // //       page_type: createCmsParentChildDto.page_type,
// // //       title: createCmsParentChildDto.title,
// // //       title_tag: createCmsParentChildDto.title_tag,
// // //       description: createCmsParentChildDto.description,
// // //       image: imagePath,
// // //     };
// // //     return this.cmsParentChildService.create(createData);
// // //   }

// // //   @Get()
// // //   findAll() {
// // //     return this.cmsParentChildService.findAll();
// // //   }

// // //   @Get(':page_type')
// // //   findOne(@Param('page_type') page_type: PageType) {
// // //     return this.cmsParentChildService.findAllByPageType(page_type);
// // //   }

// // //   @Get('by-id/:id')
// // //   findById(@Param('id') id: string) {
// // //     return this.cmsParentChildService.findById(+id);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Patch(':id')
// // //   @UseInterceptors(FileInterceptor('image'))
// // //   async update(
// // //     @Param('id') id: string,
// // //     @Body() updateCmsParentChildDto: UpdateCmsParentChildDto,
// // //     @UploadedFile() file: Express.Multer.File,
// // //   ) {
// // //     const imagePath = file ? file.path : null;
// // //     const updateData = {
// // //       ...updateCmsParentChildDto,
// // //       image: imagePath,
// // //     };
// // //     return this.cmsParentChildService.update(+id, updateData);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Patch('update-child-image/:id')
// // //   @UseInterceptors(FileInterceptor('image'))
// // //   async updateChildImage(
// // //     @Param('id') id: string,
// // //     @Body('childImageIndex') childImageIndex: number,
// // //     @Body('image_alt') imageAlt: string | undefined,
// // //     @UploadedFile() file: Express.Multer.File,
// // //   ) {
// // //     const imagePath = file ? file.path : null;
// // //     return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // //   @Delete(':id')
// // //   remove(@Param('id') id: string, @Request() req) {
// // //     ensureCmsDeletePermission(req.user);
// // //     return this.cmsParentChildService.remove(+id);
// // //   }

// // //   @UseGuards(AuthGuard('jwt'))
// // // @Patch('media-library/:filename/details')
// // // updateMediaDetails(
// // //   @Param('filename') filename: string,
// // //   @Body() data: {
// // //     folder?: string;
// // //     alt_text: string;
// // //     title?: string;
// // //     description?: string;
// // //   },
// // // ) {
// // //   return this.cmsParentChildService.updateMediaDetails(
// // //     filename,
// // //     data,
// // //   );
// // // }

// // // @UseGuards(AuthGuard('jwt'))
// // // @Patch('media-library/:filename/draft')
// // // updateMediaDraft(
// // //   @Param('filename') filename: string,
// // //   @Body('folder') folder: string,
// // //   @Body('is_draft') isDraft: boolean,
// // // ) {
// // //   return this.cmsParentChildService.updateMediaDraft(
// // //     filename,
// // //     folder,
// // //     isDraft,
// // //   );
// // // }


// // // @UseGuards(AuthGuard('jwt'))
// // // @Get('media-library/:filename/preview')
// // // previewMedia(
// // //   @Param('filename') filename: string,
// // //   @Query('folder') folder: string,
// // // ) {
// // //   const preview = this.cmsParentChildService.getMediaPreviewFile(
// // //     filename,
// // //     folder,
// // //   );

// // //   return new StreamableFile(
// // //     createReadStream(preview.filePath),
// // //     {
// // //       type: preview.mimeType,
// // //       disposition: 'inline',
// // //     },
// // //   );
// // // }

// // // }




// // import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Request, UseGuards } from '@nestjs/common';
// // import { CmsParentChildService } from './cms_parent_child.service';
// // import { MediaLibraryDeleteService } from './media-library-delete.service';
// // import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// // import { UpdateCmsParentChildDto } from './dto/update-cms_parent_child.dto';
// // import { PageType } from './entities/cms_parent_child.entity';
// // import { FileInterceptor } from '@nestjs/platform-express';
// // import { AuthGuard } from '@nestjs/passport';
// // import { RolesGuard } from '../auth/guards/roles.guard';
// // import { Roles } from '../auth/decorators/roles.decorator';
// // import { Role } from '../auth/enums/role.enum';
// // import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// // import { diskStorage } from 'multer';
// // import * as fs from 'node:fs';
// // import * as path from 'node:path';
// // import { extname } from 'node:path';
// // import { getUploadsRoot } from '../common/utils/uploads-path';

// // import { Query, StreamableFile } from '@nestjs/common';
// // import { createReadStream } from 'node:fs';
// // import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';
// // import { ImageOutputFormat } from '../common/image-optimization/image-optimization.service';

// // const mediaLibraryStorage = diskStorage({
// //   destination: (req, file, cb) => {
// //     try {
// //       const uploadDir = path.join(
// //         getUploadsRoot(),
// //         'parent-child',
// //       );

// //       fs.mkdirSync(uploadDir, { recursive: true });

// //       cb(null, uploadDir);
// //     } catch (error) {
// //       cb(error as Error, '');
// //     }
// //   },

// //   filename: (req, file, cb) => {
// //     try {
// //       const uploadDir = path.join(
// //         getUploadsRoot(),
// //         'parent-child',
// //       );

// //       fs.mkdirSync(uploadDir, { recursive: true });

// //       const extension = path.extname(file.originalname).toLowerCase();

// //       const originalName = path.basename(
// //         file.originalname,
// //         path.extname(file.originalname),
// //       );

// //       const safeName = originalName
// //         .normalize('NFKD')
// //         .replace(/[\u0300-\u036f]/g, '')
// //         .replace(/&/g, ' and ')
// //         .replace(/[^a-zA-Z0-9]+/g, '-')
// //         .replace(/^-+|-+$/g, '')
// //         .toLowerCase() || 'image';

// //       let filename = `${safeName}${extension}`;
// //       let counter = 2;

// //       while (fs.existsSync(path.join(uploadDir, filename))) {
// //         filename = `${safeName}-${counter}${extension}`;
// //         counter++;
// //       }

// //       cb(null, filename);
// //     } catch (error) {
// //       cb(error as Error, '');
// //     }
// //   },
// // });

// // @Controller('cms-parent-child')
// // export class CmsParentChildController {
// //   constructor(
// //     private readonly cmsParentChildService: CmsParentChildService,
// //     private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
// //     private readonly imageOptimizer: ImageOptimizationService,
// //   ) {}

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('upload-image')
// //   // @UseInterceptors(FileInterceptor('image'))

// //   @UseInterceptors(
// //   FileInterceptor('image', {
// //     storage: mediaLibraryStorage,
// //   }),
// // )
// //   async uploadImageOnly(
// //     @UploadedFile() file: Express.Multer.File,
// //     @Body('alt_text') altText: string,
// //     @Body('title') title: string,
// // @Body('description') description: string,
// //   ) {
// //     if (!file) {
// //       throw new BadRequestException('No file uploaded');
// //     }
// //     if (file.mimetype?.startsWith('image/')) {
// //       await this.imageOptimizer.optimize(file, { saveMetadata: false });
// //     }

// //     return this.cmsParentChildService.uploadMedia(
// //   file,
// //   altText,
// //   title,
// //   description,
// // );
// //   }

// //   @Get('clone-gurugram-to-noida')
// //   cloneDataToNoida() {
// //     return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
// //   }

// //   // Media Library endpoints.
// //   @Get('media-library')
// //   getMediaLibrary() {
// //     return this.cmsParentChildService.getAllMedia();
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('media-library/:filename/alt')
// //   updateMediaAlt(
// //     @Param('filename') targetFilename: string,
// //     @Body('alt_text') altText: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     return this.cmsParentChildService.updateMediaAlt(targetFilename, altText, folder);
// //   }

// //   @Get('media-library/alt-map')
// //   getAltMap() {
// //     return this.cmsParentChildService.getAltMap();
// //   }

// //   // Permanent media deletion is restricted to Admin role on the server.
// //   // The folder is supplied separately because filenames may repeat in
// //   // different upload folders.
// //   @UseGuards(AuthGuard('jwt'), RolesGuard)
// //   @Roles(Role.Admin)
// //   @Delete('media-library/:filename')
// //   deleteMedia(
// //     @Param('filename') filename: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     return this.mediaLibraryDeleteService.deleteMedia(filename, folder);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('replace-image/:filename')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async replaceImage(
// //     @Param('filename') targetFilename: string,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Body('alt_text') altText?: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     if (!file) {
// //       throw new BadRequestException('No new file uploaded for replacement');
// //     }

// //     // Keep the existing public URL intact by encoding the replacement in the
// //     // same format as the current target file. JPEG .jpg/.jpeg are equivalent.
// //     const targetExtension = extname(targetFilename).toLowerCase();
// //     const formatByExtension: Record<string, ImageOutputFormat> = {
// //       '.jpg': 'jpeg',
// //       '.jpeg': 'jpeg',
// //       '.png': 'png',
// //       '.webp': 'webp',
// //       '.avif': 'avif',
// //     };
// //     const outputFormat = formatByExtension[targetExtension];

// //     if (file.mimetype?.startsWith('image/') && outputFormat) {
// //       await this.imageOptimizer.optimize(file, {
// //         outputFormat,
// //         saveMetadata: false,
// //       });
// //     }

// //     return this.cmsParentChildService.replaceExistingImage(targetFilename, file, altText, folder);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post()
// //   @UseInterceptors(FileInterceptor('image'))
// //   async create(
// //     @Body() createCmsParentChildDto: CreateCmsParentChildDto,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     if (file?.mimetype?.startsWith('image/')) {
// //       await this.imageOptimizer.optimize(file);
// //     }
// //     const imagePath = file ? file.path : null;
// //     const createData = {
// //       page_type: createCmsParentChildDto.page_type,
// //       title: createCmsParentChildDto.title,
// //       title_tag: createCmsParentChildDto.title_tag,
// //       description: createCmsParentChildDto.description,
// //       image: imagePath,
// //     };
// //     return this.cmsParentChildService.create(createData);
// //   }

// //   @Get()
// //   findAll() {
// //     return this.cmsParentChildService.findAll();
// //   }

// //   @Get(':page_type')
// //   findOne(@Param('page_type') page_type: PageType) {
// //     return this.cmsParentChildService.findAllByPageType(page_type);
// //   }

// //   @Get('by-id/:id')
// //   findById(@Param('id') id: string) {
// //     return this.cmsParentChildService.findById(+id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch(':id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async update(
// //     @Param('id') id: string,
// //     @Body() updateCmsParentChildDto: UpdateCmsParentChildDto,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     if (file?.mimetype?.startsWith('image/')) {
// //       await this.imageOptimizer.optimize(file);
// //     }
// //     const imagePath = file ? file.path : null;
// //     const updateData = {
// //       ...updateCmsParentChildDto,
// //       image: imagePath,
// //     };
// //     return this.cmsParentChildService.update(+id, updateData);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('update-child-image/:id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async updateChildImage(
// //     @Param('id') id: string,
// //     @Body('childImageIndex') childImageIndex: number,
// //     @Body('image_alt') imageAlt: string | undefined,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     if (file?.mimetype?.startsWith('image/')) {
// //       await this.imageOptimizer.optimize(file);
// //     }
// //     const imagePath = file ? file.path : null;
// //     return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Delete(':id')
// //   remove(@Param('id') id: string, @Request() req) {
// //     ensureCmsDeletePermission(req.user);
// //     return this.cmsParentChildService.remove(+id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// // @Patch('media-library/:filename/details')
// // updateMediaDetails(
// //   @Param('filename') filename: string,
// //   @Body() data: {
// //     folder?: string;
// //     alt_text: string;
// //     title?: string;
// //     description?: string;
// //   },
// // ) {
// //   return this.cmsParentChildService.updateMediaDetails(
// //     filename,
// //     data,
// //   );
// // }

// // @UseGuards(AuthGuard('jwt'))
// // @Patch('media-library/:filename/draft')
// // updateMediaDraft(
// //   @Param('filename') filename: string,
// //   @Body('folder') folder: string,
// //   @Body('is_draft') isDraft: boolean,
// // ) {
// //   return this.cmsParentChildService.updateMediaDraft(
// //     filename,
// //     folder,
// //     isDraft,
// //   );
// // }


// // @UseGuards(AuthGuard('jwt'))
// // @Get('media-library/:filename/preview')
// // previewMedia(
// //   @Param('filename') filename: string,
// //   @Query('folder') folder: string,
// // ) {
// //   const preview = this.cmsParentChildService.getMediaPreviewFile(
// //     filename,
// //     folder,
// //   );

// //   return new StreamableFile(
// //     createReadStream(preview.filePath),
// //     {
// //       type: preview.mimeType,
// //       disposition: 'inline',
// //     },
// //   );
// // }

// // }




// // import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Request, UseGuards } from '@nestjs/common';
// // import { CmsParentChildService } from './cms_parent_child.service';
// // import { MediaLibraryDeleteService } from './media-library-delete.service';
// // import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// // import { UpdateCmsParentChildDto } from './dto/update-cms_parent_child.dto';
// // import { PageType } from './entities/cms_parent_child.entity';
// // import { FileInterceptor } from '@nestjs/platform-express';
// // import { AuthGuard } from '@nestjs/passport';
// // import { RolesGuard } from '../auth/guards/roles.guard';
// // import { Roles } from '../auth/decorators/roles.decorator';
// // import { Role } from '../auth/enums/role.enum';
// // import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// // import { diskStorage } from 'multer';
// // import * as fs from 'node:fs';
// // import * as path from 'node:path';
// // import { getUploadsRoot } from '../common/utils/uploads-path';

// // import { Query, StreamableFile } from '@nestjs/common';
// // import { createReadStream } from 'node:fs';

// // const mediaLibraryStorage = diskStorage({
// //   destination: (req, file, cb) => {
// //     try {
// //       const uploadDir = path.join(
// //         getUploadsRoot(),
// //         'parent-child',
// //       );

// //       fs.mkdirSync(uploadDir, { recursive: true });

// //       cb(null, uploadDir);
// //     } catch (error) {
// //       cb(error as Error, '');
// //     }
// //   },

// //   filename: (req, file, cb) => {
// //     try {
// //       const uploadDir = path.join(
// //         getUploadsRoot(),
// //         'parent-child',
// //       );

// //       fs.mkdirSync(uploadDir, { recursive: true });

// //       const extension = path.extname(file.originalname).toLowerCase();

// //       const originalName = path.basename(
// //         file.originalname,
// //         path.extname(file.originalname),
// //       );

// //       const safeName = originalName
// //         .normalize('NFKD')
// //         .replace(/[\u0300-\u036f]/g, '')
// //         .replace(/&/g, ' and ')
// //         .replace(/[^a-zA-Z0-9]+/g, '-')
// //         .replace(/^-+|-+$/g, '')
// //         .toLowerCase() || 'image';

// //       let filename = `${safeName}${extension}`;
// //       let counter = 2;

// //       while (fs.existsSync(path.join(uploadDir, filename))) {
// //         filename = `${safeName}-${counter}${extension}`;
// //         counter++;
// //       }

// //       cb(null, filename);
// //     } catch (error) {
// //       cb(error as Error, '');
// //     }
// //   },
// // });

// // @Controller('cms-parent-child')
// // export class CmsParentChildController {
// //   constructor(
// //     private readonly cmsParentChildService: CmsParentChildService,
// //     private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
// //   ) {}

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('upload-image')
// //   // @UseInterceptors(FileInterceptor('image'))

// //   @UseInterceptors(
// //   FileInterceptor('image', {
// //     storage: mediaLibraryStorage,
// //   }),
// // )
// //   uploadImageOnly(
// //     @UploadedFile() file: Express.Multer.File,
// //     @Body('alt_text') altText: string,
// //     @Body('title') title: string,
// // @Body('description') description: string,
// //   ) {
// //     if (!file) {
// //       throw new BadRequestException('No file uploaded');
// //     }

// //     return this.cmsParentChildService.uploadMedia(
// //   file,
// //   altText,
// //   title,
// //   description,
// // );
// //   }

// //   @Get('clone-gurugram-to-noida')
// //   cloneDataToNoida() {
// //     return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
// //   }

// //   // Media Library endpoints.
// //   @Get('media-library')
// //   getMediaLibrary() {
// //     return this.cmsParentChildService.getAllMedia();
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('media-library/:filename/alt')
// //   updateMediaAlt(
// //     @Param('filename') targetFilename: string,
// //     @Body('alt_text') altText: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     return this.cmsParentChildService.updateMediaAlt(targetFilename, altText, folder);
// //   }

// //   @Get('media-library/alt-map')
// //   getAltMap() {
// //     return this.cmsParentChildService.getAltMap();
// //   }

// //   // Permanent media deletion is restricted to Admin role on the server.
// //   // The folder is supplied separately because filenames may repeat in
// //   // different upload folders.
// //   @UseGuards(AuthGuard('jwt'), RolesGuard)
// //   @Roles(Role.Admin)
// //   @Delete('media-library/:filename')
// //   deleteMedia(
// //     @Param('filename') filename: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     return this.mediaLibraryDeleteService.deleteMedia(filename, folder);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('replace-image/:filename')
// //   @UseInterceptors(FileInterceptor('image'))
// //   replaceImage(
// //     @Param('filename') targetFilename: string,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Body('alt_text') altText?: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     if (!file) {
// //       throw new BadRequestException('No new file uploaded for replacement');
// //     }
// //     return this.cmsParentChildService.replaceExistingImage(targetFilename, file, altText, folder);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post()
// //   @UseInterceptors(FileInterceptor('image'))
// //   async create(
// //     @Body() createCmsParentChildDto: CreateCmsParentChildDto,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file.path : null;
// //     const createData = {
// //       page_type: createCmsParentChildDto.page_type,
// //       title: createCmsParentChildDto.title,
// //       title_tag: createCmsParentChildDto.title_tag,
// //       description: createCmsParentChildDto.description,
// //       image: imagePath,
// //     };
// //     return this.cmsParentChildService.create(createData);
// //   }

// //   @Get()
// //   findAll() {
// //     return this.cmsParentChildService.findAll();
// //   }

// //   @Get(':page_type')
// //   findOne(@Param('page_type') page_type: PageType) {
// //     return this.cmsParentChildService.findAllByPageType(page_type);
// //   }

// //   @Get('by-id/:id')
// //   findById(@Param('id') id: string) {
// //     return this.cmsParentChildService.findById(+id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch(':id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async update(
// //     @Param('id') id: string,
// //     @Body() updateCmsParentChildDto: UpdateCmsParentChildDto,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file.path : null;
// //     const updateData = {
// //       ...updateCmsParentChildDto,
// //       image: imagePath,
// //     };
// //     return this.cmsParentChildService.update(+id, updateData);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('update-child-image/:id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async updateChildImage(
// //     @Param('id') id: string,
// //     @Body('childImageIndex') childImageIndex: number,
// //     @Body('image_alt') imageAlt: string | undefined,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file.path : null;
// //     return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Delete(':id')
// //   remove(@Param('id') id: string, @Request() req) {
// //     ensureCmsDeletePermission(req.user);
// //     return this.cmsParentChildService.remove(+id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// // @Patch('media-library/:filename/details')
// // updateMediaDetails(
// //   @Param('filename') filename: string,
// //   @Body() data: {
// //     folder?: string;
// //     alt_text: string;
// //     title?: string;
// //     description?: string;
// //   },
// // ) {
// //   return this.cmsParentChildService.updateMediaDetails(
// //     filename,
// //     data,
// //   );
// // }

// // @UseGuards(AuthGuard('jwt'))
// // @Patch('media-library/:filename/draft')
// // updateMediaDraft(
// //   @Param('filename') filename: string,
// //   @Body('folder') folder: string,
// //   @Body('is_draft') isDraft: boolean,
// // ) {
// //   return this.cmsParentChildService.updateMediaDraft(
// //     filename,
// //     folder,
// //     isDraft,
// //   );
// // }


// // @UseGuards(AuthGuard('jwt'))
// // @Get('media-library/:filename/preview')
// // previewMedia(
// //   @Param('filename') filename: string,
// //   @Query('folder') folder: string,
// // ) {
// //   const preview = this.cmsParentChildService.getMediaPreviewFile(
// //     filename,
// //     folder,
// //   );

// //   return new StreamableFile(
// //     createReadStream(preview.filePath),
// //     {
// //       type: preview.mimeType,
// //       disposition: 'inline',
// //     },
// //   );
// // }

// // }




// import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Request, UseGuards } from '@nestjs/common';
// import { CmsParentChildService } from './cms_parent_child.service';
// import { MediaLibraryDeleteService } from './media-library-delete.service';
// import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// import { UpdateCmsParentChildDto } from './dto/update-cms_parent_child.dto';
// import { PageType } from './entities/cms_parent_child.entity';
// import { FileInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { RolesGuard } from '../auth/guards/roles.guard';
// import { Roles } from '../auth/decorators/roles.decorator';
// import { Role } from '../auth/enums/role.enum';
// import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// import { diskStorage } from 'multer';
// import * as fs from 'node:fs';
// import * as path from 'node:path';
// import { extname } from 'node:path';
// import { getUploadsRoot } from '../common/utils/uploads-path';

// import { Query, StreamableFile } from '@nestjs/common';
// import { createReadStream } from 'node:fs';
// import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';
// import { ImageOutputFormat } from '../common/image-optimization/image-optimization.service';
// import { assertValidVideoUpload } from '../common/video-upload/video-upload.util';

// const mediaLibraryStorage = diskStorage({
//   destination: (req, file, cb) => {
//     try {
//       const uploadDir = path.join(
//         getUploadsRoot(),
//         'parent-child',
//       );

//       fs.mkdirSync(uploadDir, { recursive: true });

//       cb(null, uploadDir);
//     } catch (error) {
//       cb(error as Error, '');
//     }
//   },

//   filename: (req, file, cb) => {
//     try {
//       const uploadDir = path.join(
//         getUploadsRoot(),
//         'parent-child',
//       );

//       fs.mkdirSync(uploadDir, { recursive: true });

//       const extension = path.extname(file.originalname).toLowerCase();

//       const originalName = path.basename(
//         file.originalname,
//         path.extname(file.originalname),
//       );

//       const safeName = originalName
//         .normalize('NFKD')
//         .replace(/[\u0300-\u036f]/g, '')
//         .replace(/&/g, ' and ')
//         .replace(/[^a-zA-Z0-9]+/g, '-')
//         .replace(/^-+|-+$/g, '')
//         .toLowerCase() || 'image';

//       let filename = `${safeName}${extension}`;
//       let counter = 2;

//       while (fs.existsSync(path.join(uploadDir, filename))) {
//         filename = `${safeName}-${counter}${extension}`;
//         counter++;
//       }

//       cb(null, filename);
//     } catch (error) {
//       cb(error as Error, '');
//     }
//   },
// });

// @Controller('cms-parent-child')
// export class CmsParentChildController {
//   constructor(
//     private readonly cmsParentChildService: CmsParentChildService,
//     private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
//     private readonly imageOptimizer: ImageOptimizationService,
//   ) {}

//   @UseGuards(AuthGuard('jwt'))
//   @Post('upload-image')
//   // @UseInterceptors(FileInterceptor('image'))

//   @UseInterceptors(
//   FileInterceptor('image', {
//     storage: mediaLibraryStorage,
//   }),
// )
//   async uploadImageOnly(
//     @UploadedFile() file: Express.Multer.File,
//     @Body('alt_text') altText: string,
//     @Body('title') title: string,
// @Body('description') description: string,
//   ) {
//     if (!file) {
//       throw new BadRequestException('No file uploaded');
//     }
//     if (file.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file, { saveMetadata: false });
//     }

//     return this.cmsParentChildService.uploadMedia(
//   file,
//   altText,
//   title,
//   description,
// );
//   }

//   @Get('clone-gurugram-to-noida')
//   cloneDataToNoida() {
//     return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
//   }

//   // Media Library endpoints.
//   @Get('media-library')
//   getMediaLibrary() {
//     return this.cmsParentChildService.getAllMedia();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('media-library/:filename/alt')
//   updateMediaAlt(
//     @Param('filename') targetFilename: string,
//     @Body('alt_text') altText: string,
//     @Body('folder') folder?: string,
//   ) {
//     return this.cmsParentChildService.updateMediaAlt(targetFilename, altText, folder);
//   }

//   @Get('media-library/alt-map')
//   getAltMap() {
//     return this.cmsParentChildService.getAltMap();
//   }

//   // Permanent media deletion is restricted to Admin role on the server.
//   // The folder is supplied separately because filenames may repeat in
//   // different upload folders.
//   @UseGuards(AuthGuard('jwt'), RolesGuard)
//   @Roles(Role.Admin)
//   @Delete('media-library/:filename')
//   deleteMedia(
//     @Param('filename') filename: string,
//     @Body('folder') folder?: string,
//   ) {
//     return this.mediaLibraryDeleteService.deleteMedia(filename, folder);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post('replace-image/:filename')
//   @UseInterceptors(FileInterceptor('image'))
//   async replaceImage(
//     @Param('filename') targetFilename: string,
//     @UploadedFile() file: Express.Multer.File,
//     @Body('alt_text') altText?: string,
//     @Body('folder') folder?: string,
//   ) {
//     if (!file) {
//       throw new BadRequestException('No new file uploaded for replacement');
//     }

//     // Keep the existing public URL intact by encoding the replacement in the
//     // same format as the current target file. JPEG .jpg/.jpeg are equivalent.
//     const targetExtension = extname(targetFilename).toLowerCase();
//     const formatByExtension: Record<string, ImageOutputFormat> = {
//       '.jpg': 'jpeg',
//       '.jpeg': 'jpeg',
//       '.png': 'png',
//       '.webp': 'webp',
//       '.avif': 'avif',
//     };
//     const outputFormat = formatByExtension[targetExtension];

//     if (file.mimetype?.startsWith('image/') && outputFormat) {
//       await this.imageOptimizer.optimize(file, {
//         outputFormat,
//         saveMetadata: false,
//       });
//     }

//     return this.cmsParentChildService.replaceExistingImage(targetFilename, file, altText, folder);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post()
//   @UseInterceptors(FileInterceptor('image'))
//   async create(
//     @Body() createCmsParentChildDto: CreateCmsParentChildDto,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     // Task 32: experience-center videos (page_type ends with "_video") - MP4/WebM only, max 10 MB
//     if (
//       file &&
//       (file.mimetype?.startsWith('video/') ||
//         String(createCmsParentChildDto?.page_type || '').endsWith('_video'))
//     ) {
//       assertValidVideoUpload(file);
//     }
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file.path : null;
//     const createData = {
//       page_type: createCmsParentChildDto.page_type,
//       title: createCmsParentChildDto.title,
//       title_tag: createCmsParentChildDto.title_tag,
//       description: createCmsParentChildDto.description,
//       image: imagePath,
//     };
//     return this.cmsParentChildService.create(createData);
//   }

//   @Get()
//   findAll() {
//     return this.cmsParentChildService.findAll();
//   }

//   @Get(':page_type')
//   findOne(@Param('page_type') page_type: PageType) {
//     return this.cmsParentChildService.findAllByPageType(page_type);
//   }

//   @Get('by-id/:id')
//   findById(@Param('id') id: string) {
//     return this.cmsParentChildService.findById(+id);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id')
//   @UseInterceptors(FileInterceptor('image'))
//   async update(
//     @Param('id') id: string,
//     @Body() updateCmsParentChildDto: UpdateCmsParentChildDto,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     // Task 32: MP4/WebM only, max 10 MB for any video sent to this endpoint
//     if (file?.mimetype?.startsWith('video/')) {
//       assertValidVideoUpload(file);
//     }
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file.path : null;
//     const updateData = {
//       ...updateCmsParentChildDto,
//       image: imagePath,
//     };
//     return this.cmsParentChildService.update(+id, updateData);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-child-image/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateChildImage(
//     @Param('id') id: string,
//     @Body('childImageIndex') childImageIndex: number,
//     @Body('image_alt') imageAlt: string | undefined,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file.path : null;
//     return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Delete(':id')
//   remove(@Param('id') id: string, @Request() req) {
//     ensureCmsDeletePermission(req.user);
//     return this.cmsParentChildService.remove(+id);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('media-library/:filename/details')
// updateMediaDetails(
//   @Param('filename') filename: string,
//   @Body() data: {
//     folder?: string;
//     alt_text: string;
//     title?: string;
//     description?: string;
//   },
// ) {
//   return this.cmsParentChildService.updateMediaDetails(
//     filename,
//     data,
//   );
// }

// @UseGuards(AuthGuard('jwt'))
// @Patch('media-library/:filename/draft')
// updateMediaDraft(
//   @Param('filename') filename: string,
//   @Body('folder') folder: string,
//   @Body('is_draft') isDraft: boolean,
// ) {
//   return this.cmsParentChildService.updateMediaDraft(
//     filename,
//     folder,
//     isDraft,
//   );
// }


// @UseGuards(AuthGuard('jwt'))
// @Get('media-library/:filename/preview')
// previewMedia(
//   @Param('filename') filename: string,
//   @Query('folder') folder: string,
// ) {
//   const preview = this.cmsParentChildService.getMediaPreviewFile(
//     filename,
//     folder,
//   );

//   return new StreamableFile(
//     createReadStream(preview.filePath),
//     {
//       type: preview.mimeType,
//       disposition: 'inline',
//     },
//   );
// }

// }



// // import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Request, UseGuards } from '@nestjs/common';
// // import { CmsParentChildService } from './cms_parent_child.service';
// // import { MediaLibraryDeleteService } from './media-library-delete.service';
// // import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// // import { UpdateCmsParentChildDto } from './dto/update-cms_parent_child.dto';
// // import { PageType } from './entities/cms_parent_child.entity';
// // import { FileInterceptor } from '@nestjs/platform-express';
// // import { AuthGuard } from '@nestjs/passport';
// // import { RolesGuard } from '../auth/guards/roles.guard';
// // import { Roles } from '../auth/decorators/roles.decorator';
// // import { Role } from '../auth/enums/role.enum';
// // import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// // import { diskStorage } from 'multer';
// // import * as fs from 'node:fs';
// // import * as path from 'node:path';
// // import { getUploadsRoot } from '../common/utils/uploads-path';

// // import { Query, StreamableFile } from '@nestjs/common';
// // import { createReadStream } from 'node:fs';

// // const mediaLibraryStorage = diskStorage({
// //   destination: (req, file, cb) => {
// //     try {
// //       const uploadDir = path.join(
// //         getUploadsRoot(),
// //         'parent-child',
// //       );

// //       fs.mkdirSync(uploadDir, { recursive: true });

// //       cb(null, uploadDir);
// //     } catch (error) {
// //       cb(error as Error, '');
// //     }
// //   },

// //   filename: (req, file, cb) => {
// //     try {
// //       const uploadDir = path.join(
// //         getUploadsRoot(),
// //         'parent-child',
// //       );

// //       fs.mkdirSync(uploadDir, { recursive: true });

// //       const extension = path.extname(file.originalname).toLowerCase();

// //       const originalName = path.basename(
// //         file.originalname,
// //         path.extname(file.originalname),
// //       );

// //       const safeName = originalName
// //         .normalize('NFKD')
// //         .replace(/[\u0300-\u036f]/g, '')
// //         .replace(/&/g, ' and ')
// //         .replace(/[^a-zA-Z0-9]+/g, '-')
// //         .replace(/^-+|-+$/g, '')
// //         .toLowerCase() || 'image';

// //       let filename = `${safeName}${extension}`;
// //       let counter = 2;

// //       while (fs.existsSync(path.join(uploadDir, filename))) {
// //         filename = `${safeName}-${counter}${extension}`;
// //         counter++;
// //       }

// //       cb(null, filename);
// //     } catch (error) {
// //       cb(error as Error, '');
// //     }
// //   },
// // });

// // @Controller('cms-parent-child')
// // export class CmsParentChildController {
// //   constructor(
// //     private readonly cmsParentChildService: CmsParentChildService,
// //     private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
// //   ) {}

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('upload-image')
// //   // @UseInterceptors(FileInterceptor('image'))

// //   @UseInterceptors(
// //   FileInterceptor('image', {
// //     storage: mediaLibraryStorage,
// //   }),
// // )
// //   uploadImageOnly(
// //     @UploadedFile() file: Express.Multer.File,
// //     @Body('alt_text') altText: string,
// //     @Body('title') title: string,
// // @Body('description') description: string,
// //   ) {
// //     if (!file) {
// //       throw new BadRequestException('No file uploaded');
// //     }

// //     return this.cmsParentChildService.uploadMedia(
// //   file,
// //   altText,
// //   title,
// //   description,
// // );
// //   }

// //   @Get('clone-gurugram-to-noida')
// //   cloneDataToNoida() {
// //     return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
// //   }

// //   // Media Library endpoints.
// //   @Get('media-library')
// //   getMediaLibrary() {
// //     return this.cmsParentChildService.getAllMedia();
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('media-library/:filename/alt')
// //   updateMediaAlt(
// //     @Param('filename') targetFilename: string,
// //     @Body('alt_text') altText: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     return this.cmsParentChildService.updateMediaAlt(targetFilename, altText, folder);
// //   }

// //   @Get('media-library/alt-map')
// //   getAltMap() {
// //     return this.cmsParentChildService.getAltMap();
// //   }

// //   // Permanent media deletion is restricted to Admin role on the server.
// //   // The folder is supplied separately because filenames may repeat in
// //   // different upload folders.
// //   @UseGuards(AuthGuard('jwt'), RolesGuard)
// //   @Roles(Role.Admin)
// //   @Delete('media-library/:filename')
// //   deleteMedia(
// //     @Param('filename') filename: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     return this.mediaLibraryDeleteService.deleteMedia(filename, folder);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post('replace-image/:filename')
// //   @UseInterceptors(FileInterceptor('image'))
// //   replaceImage(
// //     @Param('filename') targetFilename: string,
// //     @UploadedFile() file: Express.Multer.File,
// //     @Body('alt_text') altText?: string,
// //     @Body('folder') folder?: string,
// //   ) {
// //     if (!file) {
// //       throw new BadRequestException('No new file uploaded for replacement');
// //     }
// //     return this.cmsParentChildService.replaceExistingImage(targetFilename, file, altText, folder);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Post()
// //   @UseInterceptors(FileInterceptor('image'))
// //   async create(
// //     @Body() createCmsParentChildDto: CreateCmsParentChildDto,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file.path : null;
// //     const createData = {
// //       page_type: createCmsParentChildDto.page_type,
// //       title: createCmsParentChildDto.title,
// //       title_tag: createCmsParentChildDto.title_tag,
// //       description: createCmsParentChildDto.description,
// //       image: imagePath,
// //     };
// //     return this.cmsParentChildService.create(createData);
// //   }

// //   @Get()
// //   findAll() {
// //     return this.cmsParentChildService.findAll();
// //   }

// //   @Get(':page_type')
// //   findOne(@Param('page_type') page_type: PageType) {
// //     return this.cmsParentChildService.findAllByPageType(page_type);
// //   }

// //   @Get('by-id/:id')
// //   findById(@Param('id') id: string) {
// //     return this.cmsParentChildService.findById(+id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch(':id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async update(
// //     @Param('id') id: string,
// //     @Body() updateCmsParentChildDto: UpdateCmsParentChildDto,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file.path : null;
// //     const updateData = {
// //       ...updateCmsParentChildDto,
// //       image: imagePath,
// //     };
// //     return this.cmsParentChildService.update(+id, updateData);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Patch('update-child-image/:id')
// //   @UseInterceptors(FileInterceptor('image'))
// //   async updateChildImage(
// //     @Param('id') id: string,
// //     @Body('childImageIndex') childImageIndex: number,
// //     @Body('image_alt') imageAlt: string | undefined,
// //     @UploadedFile() file: Express.Multer.File,
// //   ) {
// //     const imagePath = file ? file.path : null;
// //     return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// //   @Delete(':id')
// //   remove(@Param('id') id: string, @Request() req) {
// //     ensureCmsDeletePermission(req.user);
// //     return this.cmsParentChildService.remove(+id);
// //   }

// //   @UseGuards(AuthGuard('jwt'))
// // @Patch('media-library/:filename/details')
// // updateMediaDetails(
// //   @Param('filename') filename: string,
// //   @Body() data: {
// //     folder?: string;
// //     alt_text: string;
// //     title?: string;
// //     description?: string;
// //   },
// // ) {
// //   return this.cmsParentChildService.updateMediaDetails(
// //     filename,
// //     data,
// //   );
// // }

// // @UseGuards(AuthGuard('jwt'))
// // @Patch('media-library/:filename/draft')
// // updateMediaDraft(
// //   @Param('filename') filename: string,
// //   @Body('folder') folder: string,
// //   @Body('is_draft') isDraft: boolean,
// // ) {
// //   return this.cmsParentChildService.updateMediaDraft(
// //     filename,
// //     folder,
// //     isDraft,
// //   );
// // }


// // @UseGuards(AuthGuard('jwt'))
// // @Get('media-library/:filename/preview')
// // previewMedia(
// //   @Param('filename') filename: string,
// //   @Query('folder') folder: string,
// // ) {
// //   const preview = this.cmsParentChildService.getMediaPreviewFile(
// //     filename,
// //     folder,
// //   );

// //   return new StreamableFile(
// //     createReadStream(preview.filePath),
// //     {
// //       type: preview.mimeType,
// //       disposition: 'inline',
// //     },
// //   );
// // }

// // }




// import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Request, UseGuards } from '@nestjs/common';
// import { CmsParentChildService } from './cms_parent_child.service';
// import { MediaLibraryDeleteService } from './media-library-delete.service';
// import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// import { UpdateCmsParentChildDto } from './dto/update-cms_parent_child.dto';
// import { PageType } from './entities/cms_parent_child.entity';
// import { FileInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { RolesGuard } from '../auth/guards/roles.guard';
// import { Roles } from '../auth/decorators/roles.decorator';
// import { Role } from '../auth/enums/role.enum';
// import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// import { diskStorage } from 'multer';
// import * as fs from 'node:fs';
// import * as path from 'node:path';
// import { extname } from 'node:path';
// import { getUploadsRoot } from '../common/utils/uploads-path';

// import { Query, StreamableFile } from '@nestjs/common';
// import { createReadStream } from 'node:fs';
// import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';
// import { ImageOutputFormat } from '../common/image-optimization/image-optimization.service';

// const mediaLibraryStorage = diskStorage({
//   destination: (req, file, cb) => {
//     try {
//       const uploadDir = path.join(
//         getUploadsRoot(),
//         'parent-child',
//       );

//       fs.mkdirSync(uploadDir, { recursive: true });

//       cb(null, uploadDir);
//     } catch (error) {
//       cb(error as Error, '');
//     }
//   },

//   filename: (req, file, cb) => {
//     try {
//       const uploadDir = path.join(
//         getUploadsRoot(),
//         'parent-child',
//       );

//       fs.mkdirSync(uploadDir, { recursive: true });

//       const extension = path.extname(file.originalname).toLowerCase();

//       const originalName = path.basename(
//         file.originalname,
//         path.extname(file.originalname),
//       );

//       const safeName = originalName
//         .normalize('NFKD')
//         .replace(/[\u0300-\u036f]/g, '')
//         .replace(/&/g, ' and ')
//         .replace(/[^a-zA-Z0-9]+/g, '-')
//         .replace(/^-+|-+$/g, '')
//         .toLowerCase() || 'image';

//       let filename = `${safeName}${extension}`;
//       let counter = 2;

//       while (fs.existsSync(path.join(uploadDir, filename))) {
//         filename = `${safeName}-${counter}${extension}`;
//         counter++;
//       }

//       cb(null, filename);
//     } catch (error) {
//       cb(error as Error, '');
//     }
//   },
// });

// @Controller('cms-parent-child')
// export class CmsParentChildController {
//   constructor(
//     private readonly cmsParentChildService: CmsParentChildService,
//     private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
//     private readonly imageOptimizer: ImageOptimizationService,
//   ) {}

//   @UseGuards(AuthGuard('jwt'))
//   @Post('upload-image')
//   // @UseInterceptors(FileInterceptor('image'))

//   @UseInterceptors(
//   FileInterceptor('image', {
//     storage: mediaLibraryStorage,
//   }),
// )
//   async uploadImageOnly(
//     @UploadedFile() file: Express.Multer.File,
//     @Body('alt_text') altText: string,
//     @Body('title') title: string,
// @Body('description') description: string,
//   ) {
//     if (!file) {
//       throw new BadRequestException('No file uploaded');
//     }
//     if (file.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file, { saveMetadata: false });
//     }

//     return this.cmsParentChildService.uploadMedia(
//   file,
//   altText,
//   title,
//   description,
// );
//   }

//   @Get('clone-gurugram-to-noida')
//   cloneDataToNoida() {
//     return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
//   }

//   // Media Library endpoints.
//   @Get('media-library')
//   getMediaLibrary() {
//     return this.cmsParentChildService.getAllMedia();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('media-library/:filename/alt')
//   updateMediaAlt(
//     @Param('filename') targetFilename: string,
//     @Body('alt_text') altText: string,
//     @Body('folder') folder?: string,
//   ) {
//     return this.cmsParentChildService.updateMediaAlt(targetFilename, altText, folder);
//   }

//   @Get('media-library/alt-map')
//   getAltMap() {
//     return this.cmsParentChildService.getAltMap();
//   }

//   // Permanent media deletion is restricted to Admin role on the server.
//   // The folder is supplied separately because filenames may repeat in
//   // different upload folders.
//   @UseGuards(AuthGuard('jwt'), RolesGuard)
//   @Roles(Role.Admin)
//   @Delete('media-library/:filename')
//   deleteMedia(
//     @Param('filename') filename: string,
//     @Body('folder') folder?: string,
//   ) {
//     return this.mediaLibraryDeleteService.deleteMedia(filename, folder);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post('replace-image/:filename')
//   @UseInterceptors(FileInterceptor('image'))
//   async replaceImage(
//     @Param('filename') targetFilename: string,
//     @UploadedFile() file: Express.Multer.File,
//     @Body('alt_text') altText?: string,
//     @Body('folder') folder?: string,
//   ) {
//     if (!file) {
//       throw new BadRequestException('No new file uploaded for replacement');
//     }

//     // Keep the existing public URL intact by encoding the replacement in the
//     // same format as the current target file. JPEG .jpg/.jpeg are equivalent.
//     const targetExtension = extname(targetFilename).toLowerCase();
//     const formatByExtension: Record<string, ImageOutputFormat> = {
//       '.jpg': 'jpeg',
//       '.jpeg': 'jpeg',
//       '.png': 'png',
//       '.webp': 'webp',
//       '.avif': 'avif',
//     };
//     const outputFormat = formatByExtension[targetExtension];

//     if (file.mimetype?.startsWith('image/') && outputFormat) {
//       await this.imageOptimizer.optimize(file, {
//         outputFormat,
//         saveMetadata: false,
//       });
//     }

//     return this.cmsParentChildService.replaceExistingImage(targetFilename, file, altText, folder);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post()
//   @UseInterceptors(FileInterceptor('image'))
//   async create(
//     @Body() createCmsParentChildDto: CreateCmsParentChildDto,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file.path : null;
//     const createData = {
//       page_type: createCmsParentChildDto.page_type,
//       title: createCmsParentChildDto.title,
//       title_tag: createCmsParentChildDto.title_tag,
//       description: createCmsParentChildDto.description,
//       image: imagePath,
//     };
//     return this.cmsParentChildService.create(createData);
//   }

//   @Get()
//   findAll() {
//     return this.cmsParentChildService.findAll();
//   }

//   @Get(':page_type')
//   findOne(@Param('page_type') page_type: PageType) {
//     return this.cmsParentChildService.findAllByPageType(page_type);
//   }

//   @Get('by-id/:id')
//   findById(@Param('id') id: string) {
//     return this.cmsParentChildService.findById(+id);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id')
//   @UseInterceptors(FileInterceptor('image'))
//   async update(
//     @Param('id') id: string,
//     @Body() updateCmsParentChildDto: UpdateCmsParentChildDto,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file.path : null;
//     const updateData = {
//       ...updateCmsParentChildDto,
//       image: imagePath,
//     };
//     return this.cmsParentChildService.update(+id, updateData);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-child-image/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateChildImage(
//     @Param('id') id: string,
//     @Body('childImageIndex') childImageIndex: number,
//     @Body('image_alt') imageAlt: string | undefined,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     if (file?.mimetype?.startsWith('image/')) {
//       await this.imageOptimizer.optimize(file);
//     }
//     const imagePath = file ? file.path : null;
//     return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Delete(':id')
//   remove(@Param('id') id: string, @Request() req) {
//     ensureCmsDeletePermission(req.user);
//     return this.cmsParentChildService.remove(+id);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('media-library/:filename/details')
// updateMediaDetails(
//   @Param('filename') filename: string,
//   @Body() data: {
//     folder?: string;
//     alt_text: string;
//     title?: string;
//     description?: string;
//   },
// ) {
//   return this.cmsParentChildService.updateMediaDetails(
//     filename,
//     data,
//   );
// }

// @UseGuards(AuthGuard('jwt'))
// @Patch('media-library/:filename/draft')
// updateMediaDraft(
//   @Param('filename') filename: string,
//   @Body('folder') folder: string,
//   @Body('is_draft') isDraft: boolean,
// ) {
//   return this.cmsParentChildService.updateMediaDraft(
//     filename,
//     folder,
//     isDraft,
//   );
// }


// @UseGuards(AuthGuard('jwt'))
// @Get('media-library/:filename/preview')
// previewMedia(
//   @Param('filename') filename: string,
//   @Query('folder') folder: string,
// ) {
//   const preview = this.cmsParentChildService.getMediaPreviewFile(
//     filename,
//     folder,
//   );

//   return new StreamableFile(
//     createReadStream(preview.filePath),
//     {
//       type: preview.mimeType,
//       disposition: 'inline',
//     },
//   );
// }

// }




// import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Request, UseGuards } from '@nestjs/common';
// import { CmsParentChildService } from './cms_parent_child.service';
// import { MediaLibraryDeleteService } from './media-library-delete.service';
// import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
// import { UpdateCmsParentChildDto } from './dto/update-cms_parent_child.dto';
// import { PageType } from './entities/cms_parent_child.entity';
// import { FileInterceptor } from '@nestjs/platform-express';
// import { AuthGuard } from '@nestjs/passport';
// import { RolesGuard } from '../auth/guards/roles.guard';
// import { Roles } from '../auth/decorators/roles.decorator';
// import { Role } from '../auth/enums/role.enum';
// import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// import { diskStorage } from 'multer';
// import * as fs from 'node:fs';
// import * as path from 'node:path';
// import { getUploadsRoot } from '../common/utils/uploads-path';

// import { Query, StreamableFile } from '@nestjs/common';
// import { createReadStream } from 'node:fs';

// const mediaLibraryStorage = diskStorage({
//   destination: (req, file, cb) => {
//     try {
//       const uploadDir = path.join(
//         getUploadsRoot(),
//         'parent-child',
//       );

//       fs.mkdirSync(uploadDir, { recursive: true });

//       cb(null, uploadDir);
//     } catch (error) {
//       cb(error as Error, '');
//     }
//   },

//   filename: (req, file, cb) => {
//     try {
//       const uploadDir = path.join(
//         getUploadsRoot(),
//         'parent-child',
//       );

//       fs.mkdirSync(uploadDir, { recursive: true });

//       const extension = path.extname(file.originalname).toLowerCase();

//       const originalName = path.basename(
//         file.originalname,
//         path.extname(file.originalname),
//       );

//       const safeName = originalName
//         .normalize('NFKD')
//         .replace(/[\u0300-\u036f]/g, '')
//         .replace(/&/g, ' and ')
//         .replace(/[^a-zA-Z0-9]+/g, '-')
//         .replace(/^-+|-+$/g, '')
//         .toLowerCase() || 'image';

//       let filename = `${safeName}${extension}`;
//       let counter = 2;

//       while (fs.existsSync(path.join(uploadDir, filename))) {
//         filename = `${safeName}-${counter}${extension}`;
//         counter++;
//       }

//       cb(null, filename);
//     } catch (error) {
//       cb(error as Error, '');
//     }
//   },
// });

// @Controller('cms-parent-child')
// export class CmsParentChildController {
//   constructor(
//     private readonly cmsParentChildService: CmsParentChildService,
//     private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
//   ) {}

//   @UseGuards(AuthGuard('jwt'))
//   @Post('upload-image')
//   // @UseInterceptors(FileInterceptor('image'))

//   @UseInterceptors(
//   FileInterceptor('image', {
//     storage: mediaLibraryStorage,
//   }),
// )
//   uploadImageOnly(
//     @UploadedFile() file: Express.Multer.File,
//     @Body('alt_text') altText: string,
//     @Body('title') title: string,
// @Body('description') description: string,
//   ) {
//     if (!file) {
//       throw new BadRequestException('No file uploaded');
//     }

//     return this.cmsParentChildService.uploadMedia(
//   file,
//   altText,
//   title,
//   description,
// );
//   }

//   @Get('clone-gurugram-to-noida')
//   cloneDataToNoida() {
//     return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
//   }

//   // Media Library endpoints.
//   @Get('media-library')
//   getMediaLibrary() {
//     return this.cmsParentChildService.getAllMedia();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('media-library/:filename/alt')
//   updateMediaAlt(
//     @Param('filename') targetFilename: string,
//     @Body('alt_text') altText: string,
//     @Body('folder') folder?: string,
//   ) {
//     return this.cmsParentChildService.updateMediaAlt(targetFilename, altText, folder);
//   }

//   @Get('media-library/alt-map')
//   getAltMap() {
//     return this.cmsParentChildService.getAltMap();
//   }

//   // Permanent media deletion is restricted to Admin role on the server.
//   // The folder is supplied separately because filenames may repeat in
//   // different upload folders.
//   @UseGuards(AuthGuard('jwt'), RolesGuard)
//   @Roles(Role.Admin)
//   @Delete('media-library/:filename')
//   deleteMedia(
//     @Param('filename') filename: string,
//     @Body('folder') folder?: string,
//   ) {
//     return this.mediaLibraryDeleteService.deleteMedia(filename, folder);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post('replace-image/:filename')
//   @UseInterceptors(FileInterceptor('image'))
//   replaceImage(
//     @Param('filename') targetFilename: string,
//     @UploadedFile() file: Express.Multer.File,
//     @Body('alt_text') altText?: string,
//     @Body('folder') folder?: string,
//   ) {
//     if (!file) {
//       throw new BadRequestException('No new file uploaded for replacement');
//     }
//     return this.cmsParentChildService.replaceExistingImage(targetFilename, file, altText, folder);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Post()
//   @UseInterceptors(FileInterceptor('image'))
//   async create(
//     @Body() createCmsParentChildDto: CreateCmsParentChildDto,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     const imagePath = file ? file.path : null;
//     const createData = {
//       page_type: createCmsParentChildDto.page_type,
//       title: createCmsParentChildDto.title,
//       title_tag: createCmsParentChildDto.title_tag,
//       description: createCmsParentChildDto.description,
//       image: imagePath,
//     };
//     return this.cmsParentChildService.create(createData);
//   }

//   @Get()
//   findAll() {
//     return this.cmsParentChildService.findAll();
//   }

//   @Get(':page_type')
//   findOne(@Param('page_type') page_type: PageType) {
//     return this.cmsParentChildService.findAllByPageType(page_type);
//   }

//   @Get('by-id/:id')
//   findById(@Param('id') id: string) {
//     return this.cmsParentChildService.findById(+id);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id')
//   @UseInterceptors(FileInterceptor('image'))
//   async update(
//     @Param('id') id: string,
//     @Body() updateCmsParentChildDto: UpdateCmsParentChildDto,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     const imagePath = file ? file.path : null;
//     const updateData = {
//       ...updateCmsParentChildDto,
//       image: imagePath,
//     };
//     return this.cmsParentChildService.update(+id, updateData);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch('update-child-image/:id')
//   @UseInterceptors(FileInterceptor('image'))
//   async updateChildImage(
//     @Param('id') id: string,
//     @Body('childImageIndex') childImageIndex: number,
//     @Body('image_alt') imageAlt: string | undefined,
//     @UploadedFile() file: Express.Multer.File,
//   ) {
//     const imagePath = file ? file.path : null;
//     return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Delete(':id')
//   remove(@Param('id') id: string, @Request() req) {
//     ensureCmsDeletePermission(req.user);
//     return this.cmsParentChildService.remove(+id);
//   }

//   @UseGuards(AuthGuard('jwt'))
// @Patch('media-library/:filename/details')
// updateMediaDetails(
//   @Param('filename') filename: string,
//   @Body() data: {
//     folder?: string;
//     alt_text: string;
//     title?: string;
//     description?: string;
//   },
// ) {
//   return this.cmsParentChildService.updateMediaDetails(
//     filename,
//     data,
//   );
// }

// @UseGuards(AuthGuard('jwt'))
// @Patch('media-library/:filename/draft')
// updateMediaDraft(
//   @Param('filename') filename: string,
//   @Body('folder') folder: string,
//   @Body('is_draft') isDraft: boolean,
// ) {
//   return this.cmsParentChildService.updateMediaDraft(
//     filename,
//     folder,
//     isDraft,
//   );
// }


// @UseGuards(AuthGuard('jwt'))
// @Get('media-library/:filename/preview')
// previewMedia(
//   @Param('filename') filename: string,
//   @Query('folder') folder: string,
// ) {
//   const preview = this.cmsParentChildService.getMediaPreviewFile(
//     filename,
//     folder,
//   );

//   return new StreamableFile(
//     createReadStream(preview.filePath),
//     {
//       type: preview.mimeType,
//       disposition: 'inline',
//     },
//   );
// }

// }




import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Request, UseGuards } from '@nestjs/common';
import { CmsParentChildService } from './cms_parent_child.service';
import { MediaLibraryDeleteService } from './media-library-delete.service';
import { CreateCmsParentChildDto } from './dto/create-cms_parent_child.dto';
import { UpdateCmsParentChildDto } from './dto/update-cms_parent_child.dto';
import { PageType } from './entities/cms_parent_child.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

import { diskStorage } from 'multer';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { extname } from 'node:path';
import { getUploadsRoot } from '../common/utils/uploads-path';

import { Query, StreamableFile } from '@nestjs/common';
import { createReadStream } from 'node:fs';
import { ImageOptimizationService } from '../common/image-optimization/image-optimization.service';
import { ImageOutputFormat } from '../common/image-optimization/image-optimization.service';
import { assertValidVideoUpload } from '../common/video-upload/video-upload.util';

const mediaLibraryStorage = diskStorage({
  destination: (req, file, cb) => {
    try {
      const uploadDir = path.join(
        getUploadsRoot(),
        'parent-child',
      );

      fs.mkdirSync(uploadDir, { recursive: true });

      cb(null, uploadDir);
    } catch (error) {
      cb(error as Error, '');
    }
  },

  filename: (req, file, cb) => {
    try {
      const uploadDir = path.join(
        getUploadsRoot(),
        'parent-child',
      );

      fs.mkdirSync(uploadDir, { recursive: true });

      const extension = path.extname(file.originalname).toLowerCase();

      const originalName = path.basename(
        file.originalname,
        path.extname(file.originalname),
      );

      const safeName = originalName
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/&/g, ' and ')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .toLowerCase() || 'image';

      let filename = `${safeName}${extension}`;
      let counter = 2;

      while (fs.existsSync(path.join(uploadDir, filename))) {
        filename = `${safeName}-${counter}${extension}`;
        counter++;
      }

      cb(null, filename);
    } catch (error) {
      cb(error as Error, '');
    }
  },
});

@Controller('cms-parent-child')
export class CmsParentChildController {
  constructor(
    private readonly cmsParentChildService: CmsParentChildService,
    private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
    private readonly imageOptimizer: ImageOptimizationService,
  ) {}

  @UseGuards(AuthGuard('jwt'))
  @Post('upload-image')
  // @UseInterceptors(FileInterceptor('image'))

  @UseInterceptors(
  FileInterceptor('image', {
    storage: mediaLibraryStorage,
  }),
)
  async uploadImageOnly(
    @UploadedFile() file: Express.Multer.File,
    @Body('alt_text') altText: string,
    @Body('title') title: string,
@Body('description') description: string,
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    if (file.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file, { saveMetadata: false });
    }

    return this.cmsParentChildService.uploadMedia(
  file,
  altText,
  title,
  description,
);
  }

  @Get('clone-gurugram-to-noida')
  cloneDataToNoida() {
    return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
  }

  // Media Library endpoints.
  // Bulk media publication, Trash and metadata actions.
  @UseGuards(AuthGuard('jwt'))
  @Patch('media-library/bulk')
  bulkMediaAction(@Body() body: any, @Request() req) {
    return this.cmsParentChildService.bulkMediaAction(body, req.user);
  }

  @Get('media-library')
  getMediaLibrary() {
    return this.cmsParentChildService.getAllMedia();
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('media-library/:filename/alt')
  updateMediaAlt(
    @Param('filename') targetFilename: string,
    @Body('alt_text') altText: string,
    @Body('folder') folder?: string,
  ) {
    return this.cmsParentChildService.updateMediaAlt(targetFilename, altText, folder);
  }

  @Get('media-library/alt-map')
  getAltMap() {
    return this.cmsParentChildService.getAltMap();
  }

  // Permanent media deletion is restricted to Admin role on the server.
  // The folder is supplied separately because filenames may repeat in
  // different upload folders.
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Delete('media-library/:filename')
  deleteMedia(
    @Param('filename') filename: string,
    @Body('folder') folder?: string,
  ) {
    return this.mediaLibraryDeleteService.deleteMedia(filename, folder);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('replace-image/:filename')
  @UseInterceptors(FileInterceptor('image'))
  async replaceImage(
    @Param('filename') targetFilename: string,
    @UploadedFile() file: Express.Multer.File,
    @Body('alt_text') altText?: string,
    @Body('folder') folder?: string,
  ) {
    if (!file) {
      throw new BadRequestException('No new file uploaded for replacement');
    }

    // Keep the existing public URL intact by encoding the replacement in the
    // same format as the current target file. JPEG .jpg/.jpeg are equivalent.
    const targetExtension = extname(targetFilename).toLowerCase();
    const formatByExtension: Record<string, ImageOutputFormat> = {
      '.jpg': 'jpeg',
      '.jpeg': 'jpeg',
      '.png': 'png',
      '.webp': 'webp',
      '.avif': 'avif',
    };
    const outputFormat = formatByExtension[targetExtension];

    if (file.mimetype?.startsWith('video/')) {
      assertValidVideoUpload(file);
    }

    if (file.mimetype?.startsWith('image/') && outputFormat) {
      await this.imageOptimizer.optimize(file, {
        outputFormat,
        saveMetadata: false,
      });
    }

    return this.cmsParentChildService.replaceExistingImage(targetFilename, file, altText, folder);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @UseInterceptors(FileInterceptor('image'))
  async create(
    @Body() createCmsParentChildDto: CreateCmsParentChildDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    // Task 32: experience-center videos (page_type ends with "_video") - MP4/WebM only, max 10 MB
    if (
      file &&
      (file.mimetype?.startsWith('video/') ||
        String(createCmsParentChildDto?.page_type || '').endsWith('_video'))
    ) {
      assertValidVideoUpload(file);
    }
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    const imagePath = file ? file.path : null;
    const createData = {
      page_type: createCmsParentChildDto.page_type,
      title: createCmsParentChildDto.title,
      title_tag: createCmsParentChildDto.title_tag,
      description: createCmsParentChildDto.description,
      image: imagePath,
    };
    return this.cmsParentChildService.create(createData);
  }

  @Get()
  findAll() {
    return this.cmsParentChildService.findAll();
  }

  @Get(':page_type')
  findOne(@Param('page_type') page_type: PageType) {
    return this.cmsParentChildService.findAllByPageType(page_type);
  }

  @Get('by-id/:id')
  findById(@Param('id') id: string) {
    return this.cmsParentChildService.findById(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  @UseInterceptors(FileInterceptor('image'))
  async update(
    @Param('id') id: string,
    @Body() updateCmsParentChildDto: UpdateCmsParentChildDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    // Task 32: MP4/WebM only, max 10 MB for any video sent to this endpoint
    if (file?.mimetype?.startsWith('video/')) {
      assertValidVideoUpload(file);
    }
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    const imagePath = file ? file.path : null;
    const updateData = {
      ...updateCmsParentChildDto,
      image: imagePath,
    };
    return this.cmsParentChildService.update(+id, updateData);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update-child-image/:id')
  @UseInterceptors(FileInterceptor('image'))
  async updateChildImage(
    @Param('id') id: string,
    @Body('childImageIndex') childImageIndex: number,
    @Body('image_alt') imageAlt: string | undefined,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (file?.mimetype?.startsWith('image/')) {
      await this.imageOptimizer.optimize(file);
    }
    const imagePath = file ? file.path : null;
    return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.cmsParentChildService.remove(+id);
  }

  @UseGuards(AuthGuard('jwt'))
@Patch('media-library/:filename/details')
updateMediaDetails(
  @Param('filename') filename: string,
  @Body() data: {
    folder?: string;
    alt_text: string;
    title?: string;
    description?: string;
  },
) {
  return this.cmsParentChildService.updateMediaDetails(
    filename,
    data,
  );
}

@UseGuards(AuthGuard('jwt'))
@Patch('media-library/:filename/draft')
updateMediaDraft(
  @Param('filename') filename: string,
  @Body('folder') folder: string,
  @Body('is_draft') isDraft: boolean,
) {
  return this.cmsParentChildService.updateMediaDraft(
    filename,
    folder,
    isDraft,
  );
}


@UseGuards(AuthGuard('jwt'))
@Get('media-library/:filename/preview')
previewMedia(
  @Param('filename') filename: string,
  @Query('folder') folder: string,
) {
  const preview = this.cmsParentChildService.getMediaPreviewFile(
    filename,
    folder,
  );

  return new StreamableFile(
    createReadStream(preview.filePath),
    {
      type: preview.mimeType,
      disposition: 'inline',
    },
  );
}

}
