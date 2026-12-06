import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LayoutTemplate } from './entities/layout-template.entity';

const SCOPES = ['page', 'blog'];
const MAX_SECTIONS = 40;
const MAX_LAYOUT_BYTES = 400 * 1024;

@Injectable()
export class LayoutTemplatesService {
  constructor(
    @InjectRepository(LayoutTemplate)
    private readonly repo: Repository<LayoutTemplate>,
  ) {}

  findAll(scope?: string) {
    const where = scope && SCOPES.includes(scope) ? { scope } : {};
    return this.repo.find({ where, order: { name: 'ASC' } });
  }

  async create(body: any, user?: any) {
    const name = String(body?.name ?? '').trim().slice(0, 120);
    const scope = String(body?.scope ?? 'page');
    const layout = body?.layout;

    if (!name) throw new BadRequestException('Template name is required.');
    if (!SCOPES.includes(scope)) throw new BadRequestException('scope must be "page" or "blog".');
    if (!layout || typeof layout !== 'object' || !Array.isArray(layout.sections)) {
      throw new BadRequestException('layout.sections must be an array.');
    }
    if (layout.sections.length === 0 || layout.sections.length > MAX_SECTIONS) {
      throw new BadRequestException(`A template needs 1 to ${MAX_SECTIONS} sections.`);
    }
    if (Buffer.byteLength(JSON.stringify(layout)) > MAX_LAYOUT_BYTES) {
      throw new BadRequestException('Template is too large.');
    }
    const exists = await this.repo.findOne({ where: { name, scope } });
    if (exists) throw new BadRequestException('A template with this name already exists.');

    const row = this.repo.create({
      name,
      scope,
      layout,
      created_by: user?.email || user?.username || user?.name || null,
    });
    return this.repo.save(row);
  }

  async remove(id: number) {
    const row = await this.repo.findOne({ where: { id } });
    if (!row) throw new NotFoundException('Template not found.');
    await this.repo.remove(row);
    return { deleted: true };
  }
}
