// // import { Module } from '@nestjs/common';
// // import { TypeOrmModule } from '@nestjs/typeorm';
// // import { CmsPage } from '../cms-pages/entities/cms-page.entity';
// // import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
// // import { TrashController } from './trash.controller';
// // import { TrashService } from './trash.service';

// // @Module({
// //   imports: [TypeOrmModule.forFeature([CmsPage, CmsBlog])],
// //   controllers: [TrashController],
// //   providers: [TrashService],
// // })
// // export class TrashModule {}




// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { CmsPage } from '../cms-pages/entities/cms-page.entity';
// import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
// import { MediaAsset } from '../cms_parent_child/entities/media-asset.entity';
// import { MediaLibraryDeleteService } from '../cms_parent_child/media-library-delete.service';
// import { TrashController } from './trash.controller';
// import { TrashService } from './trash.service';

// @Module({
//   imports: [TypeOrmModule.forFeature([CmsPage, CmsBlog, MediaAsset])],
//   controllers: [TrashController],
//   providers: [TrashService, MediaLibraryDeleteService],
// })
// export class TrashModule {}




// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { CmsPage } from '../cms-pages/entities/cms-page.entity';
// import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
// import { TrashController } from './trash.controller';
// import { TrashService } from './trash.service';

// @Module({
//   imports: [TypeOrmModule.forFeature([CmsPage, CmsBlog])],
//   controllers: [TrashController],
//   providers: [TrashService],
// })
// export class TrashModule {}




import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CmsPage } from '../cms-pages/entities/cms-page.entity';
import { CmsBlog } from '../cms_blog/entities/cms_blog.entity';
import { MediaAsset } from '../cms_parent_child/entities/media-asset.entity';
import { MediaLibraryDeleteService } from '../cms_parent_child/media-library-delete.service';
import { CmsCity } from '../cms_city/entities/cms_city.entity';
import { TrashController } from './trash.controller';
import { TrashService } from './trash.service';

@Module({
  imports: [TypeOrmModule.forFeature([CmsPage, CmsBlog, CmsCity, MediaAsset])],
  controllers: [TrashController],
  providers: [TrashService, MediaLibraryDeleteService],
})
export class TrashModule {}