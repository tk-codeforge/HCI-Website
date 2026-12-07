import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CmsPage } from '../cms-pages/entities/cms-page.entity';
import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
import { TrashController } from './trash.controller';
import { TrashService } from './trash.service';

@Module({
  imports: [TypeOrmModule.forFeature([CmsPage, CmsBlog])],
  controllers: [TrashController],
  providers: [TrashService],
})
export class TrashModule {}
