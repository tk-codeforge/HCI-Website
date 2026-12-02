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

@Controller('cms-parent-child')
export class CmsParentChildController {
  constructor(
    private readonly cmsParentChildService: CmsParentChildService,
    private readonly mediaLibraryDeleteService: MediaLibraryDeleteService,
  ) {}

  @UseGuards(AuthGuard('jwt'))
  @Post('upload-image')
  @UseInterceptors(FileInterceptor('image'))
  uploadImageOnly(
    @UploadedFile() file: Express.Multer.File,
    @Body('alt_text') altText: string,
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    return this.cmsParentChildService.uploadMedia(file, altText);
  }

  @Get('clone-gurugram-to-noida')
  cloneDataToNoida() {
    return this.cmsParentChildService.duplicateGurugramToNoidaExtension();
  }

  // Media Library endpoints.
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
  replaceImage(
    @Param('filename') targetFilename: string,
    @UploadedFile() file: Express.Multer.File,
    @Body('alt_text') altText?: string,
    @Body('folder') folder?: string,
  ) {
    if (!file) {
      throw new BadRequestException('No new file uploaded for replacement');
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
    const imagePath = file ? file.path : null;
    return this.cmsParentChildService.updateChildImage(+id, childImageIndex, imagePath, imageAlt);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.cmsParentChildService.remove(+id);
  }
}
