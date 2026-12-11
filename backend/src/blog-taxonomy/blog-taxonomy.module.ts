import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BlogCategory } from './entities/blog-category.entity';
import { BlogTag } from './entities/blog-tag.entity';
import { BlogAuthor } from './entities/blog-author.entity';
import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
import { BlogTaxonomyController } from './blog-taxonomy.controller';
import { BlogTaxonomyService } from './blog-taxonomy.service';
import { ImageOptimizationModule } from '../common/image-optimization/image-optimization.module';

@Module({
  imports: [TypeOrmModule.forFeature([BlogCategory, BlogTag, BlogAuthor, CmsBlog]), ImageOptimizationModule],
  controllers: [BlogTaxonomyController],
  providers: [BlogTaxonomyService],
  exports: [BlogTaxonomyService, TypeOrmModule],
})
export class BlogTaxonomyModule {}
