import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { findUrlConflict, normalizeSlug, UrlCheckType } from './url-check.util';

@Controller('url-check')
export class UrlCheckController {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async check(
    @Query('type') type?: string,
    @Query('slug') slug?: string,
    @Query('excludeId') excludeId?: string,
  ) {
    const kind: UrlCheckType = type === 'blog' ? 'blog' : 'page';
    const clean = normalizeSlug(slug, kind);
    const path = kind === 'blog' ? `/blog/${clean}` : `/${clean}`;
    if (!clean) return { available: false, slug: clean, path, message: 'URL slug is required.' };

    const id = excludeId !== undefined && excludeId !== '' && !Number.isNaN(Number(excludeId)) ? Number(excludeId) : undefined;
    const conflict = await findUrlConflict(this.dataSource.manager, kind, clean, id);
    return conflict
      ? { available: false, slug: clean, path, message: conflict.message, conflict }
      : { available: true, slug: clean, path };
  }
}