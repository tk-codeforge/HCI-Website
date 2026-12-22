import { Injectable, Logger } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';
import { getUploadsRoot } from '../utils/uploads-path';
import { AltPair, MetaMap, collectPairs, fallbackAlt, parseImageRef } from './media-meta.util';

const TTL_MS = 30_000;
/** Old copies, logs and accounts must never feed the library. */
const SKIP_ENTITIES = /MediaAsset|Version|Trash|Log|User|History/i;

@Injectable()
export class MediaMetaService {
  private readonly logger = new Logger(MediaMetaService.name);
  private cache: { map: MetaMap; expiresAt: number } | null = null;

  constructor(
    @InjectRepository(MediaAsset) private readonly assets: Repository<MediaAsset>,
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  invalidate() {
    this.cache = null;
  }

  private isRealAlt(row: MediaAsset) {
    const alt = row.alt_text?.trim();
    return Boolean(alt) && alt !== fallbackAlt(row.filename);
  }

  async getMap(): Promise<MetaMap> {
    if (this.cache && this.cache.expiresAt > Date.now()) return this.cache.map;
    const rows = await this.assets.find();
    const map: MetaMap = new Map();
    for (const row of rows) {
      if (row.is_trashed) continue;
      const meta = {
        ...(this.isRealAlt(row) ? { alt: row.alt_text.trim() } : {}),
        ...(row.title ? { title: row.title } : {}),
        ...(row.description ? { description: row.description } : {}),
      };
      if (Object.keys(meta).length) map.set(`${row.folder}/${row.filename}`, meta);
    }
    this.cache = { map, expiresAt: Date.now() + TTL_MS };
    return map;
  }

  private locate(image: string): { folder: string; filename: string } | null {
    const ref = parseImageRef(image);
    if (!ref || path.basename(ref.filename) !== ref.filename) return null;
    const root = getUploadsRoot();
    const folders = ref.folder
      ? [ref.folder]
      : fs.existsSync(root) ? fs.readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : [];
    const hits = folders.filter((folder) => fs.existsSync(path.join(root, folder, ref.filename)));
    return hits.length === 1 ? { folder: hits[0], filename: ref.filename } : null;
  }

  /** overwrite=true: the editor just typed it. overwrite=false: only fill empty library entries. */
  async saveAlts(pairs: AltPair[], overwrite: boolean): Promise<number> {
    let updated = 0;
    const done = new Set<string>();
    for (const { image, alt } of pairs) {
      const target = this.locate(image);
      if (!target) continue;
      const key = `${target.folder}/${target.filename}`;
      const text = alt.slice(0, 255);
      if (done.has(key) || text === fallbackAlt(target.filename)) continue;
      done.add(key);
      const row = (await this.assets.findOne({ where: target })) || this.assets.create(target);
      if (row.is_trashed || row.alt_text === text || (!overwrite && this.isRealAlt(row))) continue;
      row.alt_text = text;
      row.original_name ||= target.filename;
      await this.assets.save(row);
      updated++;
    }
    if (updated) this.invalidate();
    return updated;
  }

  /** One-time (repeatable) import of the alt texts already saved on pages. */
  async importFromContent() {
    const pairs: AltPair[] = [];
    for (const entity of this.dataSource.entityMetadatas) {
      if (SKIP_ENTITIES.test(entity.name)) continue;
      try {
        const rows = await this.dataSource.getRepository(entity.target).find();
        rows.forEach((row) => collectPairs(row, pairs));
      } catch (error) {
        this.logger.warn(`Skipped ${entity.name}: ${error.message}`);
      }
    }
    const updated = await this.saveAlts(pairs, false);
    return { message: `${updated} image alt text(s) copied from pages into the Media Library.`, updated };
  }
}
