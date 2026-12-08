import { BadRequestException, Body, Controller, Delete, Get, Param, ParseIntPipe, Put, Query, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
import { PageMediaService } from './page-media.service';

@Controller('page-media')
export class PageMediaController {
  constructor(private readonly pageMediaService: PageMediaService) {}

  // Public: the website reads the banner / visibility of the page it is rendering. Returns {} when nothing is set.
  @Get('route')
  async byRoute(@Query('path') path: string) {
    if (!path) throw new BadRequestException('Path query parameter is required');
    const media = await this.pageMediaService.findByPath(path);
    if (!media) return {};
    const { updated_by, ...publicFields } = media as any;
    return publicFields;
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll() {
    return this.pageMediaService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Put()
  upsert(@Body() body: any, @Request() req) {
    return this.pageMediaService.upsert(body, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.pageMediaService.remove(id);
  }
}
