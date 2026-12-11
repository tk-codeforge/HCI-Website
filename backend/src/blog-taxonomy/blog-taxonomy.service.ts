import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BlogCategory } from './entities/blog-category.entity';
import { BlogTag } from './entities/blog-tag.entity';
import { BlogAuthor } from './entities/blog-author.entity';
import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';

const makeSlug = (value: string) => String(value || '').trim().toLowerCase()
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

@Injectable()
export class BlogTaxonomyService {
  constructor(
    @InjectRepository(BlogCategory) private categories: Repository<BlogCategory>,
    @InjectRepository(BlogTag) private tags: Repository<BlogTag>,
    @InjectRepository(BlogAuthor) private authors: Repository<BlogAuthor>,
    @InjectRepository(CmsBlog) private blogs: Repository<CmsBlog>,
  ) {}

  listCategories() { return this.categories.find({ order: { sort_order: 'ASC', name: 'ASC' } }); }
  listTags() { return this.tags.find({ order: { name: 'ASC' } }); }
  listAuthors() { return this.authors.find({ order: { name: 'ASC' } }); }

  async saveCategory(data: any, id?: number) {
    const name = String(data?.name || '').trim();
    if (!name) throw new BadRequestException('Category name is required');
    const existing = id ? await this.categories.findOneBy({ id }) : null;
    if (id && !existing) throw new NotFoundException('Category not found');
    const slug = makeSlug(data.slug || name);
    if (!slug) throw new BadRequestException('A valid category slug is required');
    const duplicate = await this.categories.findOneBy({ slug });
    if (duplicate && duplicate.id !== id) throw new BadRequestException('This category slug is already in use');
    return this.categories.save(this.categories.create({
      ...(existing || {}), name, slug,
      h1: data.h1?.trim() || null, intro: data.intro?.trim() || null,
      meta_title: data.meta_title?.trim() || null,
      meta_description: data.meta_description?.trim() || null,
      sort_order: Number(data.sort_order) || 0,
    }));
  }

  async deleteCategory(id: number) {
    const item = await this.categories.findOneBy({ id });
    if (!item) throw new NotFoundException('Category not found');
    // Posts retain their content; category assignment is cleared by the FK-free nullable id.
    await this.blogs.update({ category_id: id }, { category_id: null });
    await this.categories.delete(id);
    return { message: 'Category deleted' };
  }

  async saveTag(data: any, id?: number) {
    const name = String(data?.name || '').trim();
    if (!name) throw new BadRequestException('Tag name is required');
    const existing = id ? await this.tags.findOneBy({ id }) : null;
    if (id && !existing) throw new NotFoundException('Tag not found');
    const slug = makeSlug(data.slug || name);
    if (!slug) throw new BadRequestException('A valid tag slug is required');
    const duplicate = await this.tags.findOneBy({ slug });
    if (duplicate && duplicate.id !== id) throw new BadRequestException('This tag slug is already in use');
    const saved = await this.tags.save(this.tags.create({ ...(existing || {}), name, slug }));
    if (existing && existing.name !== name) {
      const posts = await this.blogs.find();
      for (const post of posts) {
        const current = Array.isArray(post.tags) ? post.tags : [];
        if (current.includes(existing.name)) {
          await this.blogs.update(post.id, { tags: current.map((tag) => tag === existing.name ? name : tag) });
        }
      }
    }
    return saved;
  }
  async deleteTag(id: number) {
    const tag = await this.tags.findOneBy({ id });
    if (!tag) throw new NotFoundException('Tag not found');
    const posts = await this.blogs.find();
    for (const post of posts) {
      const current = Array.isArray(post.tags) ? post.tags : [];
      if (current.includes(tag.name)) await this.blogs.update(post.id, { tags: current.filter((name) => name !== tag.name) });
    }
    await this.tags.delete(id); return { message: 'Tag deleted' };
  }

  async saveAuthor(data: any, photo: string | null, id?: number) {
    const name = String(data?.name || '').trim();
    if (!name) throw new BadRequestException('Author name is required');
    const existing = id ? await this.authors.findOneBy({ id }) : null;
    if (id && !existing) throw new NotFoundException('Author not found');
    return this.authors.save(this.authors.create({
      ...(existing || {}), name, photo: photo || data.photo || existing?.photo || null,
      photo_alt: data.photo_alt?.trim() || existing?.photo_alt || null,
      designation: data.designation?.trim() || null, bio: data.bio?.trim() || null,
    }));
  }
  async deleteAuthor(id: number) {
    if (!await this.authors.findOneBy({ id })) throw new NotFoundException('Author not found');
    await this.blogs.update({ author_id: id }, { author_id: null });
    await this.authors.delete(id); return { message: 'Author deleted' };
  }
}
