import { Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CmsParentChildService } from '../../cms_parent_child/cms_parent_child.service';
import { MediaMetaService } from './media-meta.service';

const typeOf = (name: string) =>
  /\.(mp4|webm|mov|m4v|ogv)$/i.test(name) ? 'video' : /\.(jpe?g|png|webp|gif|avif|svg)$/i.test(name) ? 'image' : 'other';

@Controller('cms-parent-child/media-sync')
export class MediaSyncController {
  constructor(
    private readonly media: CmsParentChildService,
    private readonly meta: MediaMetaService,
  ) {}

  /** Public: the website renders these into the page source. */
  @Get('meta')
  async getMeta() {
    return Object.fromEntries(await this.meta.getMap());
  }

  /** Same data as GET media-library, filtered on the server and sent 10 at a time. */
  @UseGuards(AuthGuard('jwt'))
  @Get('list')
  async list(@Query() query: Record<string, string>) {
    const all: any[] = await this.media.getAllMedia();
    const search = String(query.search || '').trim().toLowerCase();
    const filtered = all.filter((file) => {
      const status = file.is_trashed ? 'trash' : file.is_draft ? 'draft' : 'published';
      const day = new Date(file.created_at).toISOString().slice(0, 10);
      return (query.status ? status === query.status : status !== 'trash') &&
        (!query.type || typeOf(file.filename) === query.type) &&
        (!query.folder || file.folder === query.folder) &&
        (!query.dateFrom || day >= query.dateFrom) &&
        (!query.dateTo || day <= query.dateTo) &&
        (!search || [file.filename, file.url, file.alt_text, file.title, file.description].join(' ').toLowerCase().includes(search));
    });
    const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 50);
    const offset = Math.max(Number(query.offset) || 0, 0);
    return {
      items: filtered.slice(offset, offset + limit),
      total: filtered.length,
      allTotal: all.length,
      folders: [...new Set(all.map((file) => file.folder))].sort(),
    };
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('import-alt')
  importAlt() {
    return this.meta.importFromContent();
  }
}
