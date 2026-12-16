import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ThankYouReplicaService } from './thank-you-replica.service';
import { CreateThankYouReplicaDto, UpdateThankYouReplicaDto } from './dto/thank-you-replica.dto';

@Controller('thank-you-replica')
export class ThankYouReplicaController {
  constructor(private readonly service: ThankYouReplicaService) {}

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
  @Get(':id')
  one(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() dto: CreateThankYouReplicaDto) {
    return this.service.create(dto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateThankYouReplicaDto) {
    return this.service.update(id, dto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
