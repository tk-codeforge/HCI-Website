// import { Module } from '@nestjs/common';
// import { SeoTagController } from './seo_tag.controller';
// import { SeoTagService } from './seo_tag.service';
// import { SeoTag } from './entities/seo_tag.entity';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { PageMediaModule } from '../page-media/page-media.module';


 
// @Module({
//   // imports:[TypeOrmModule.forFeature([SeoTag])],
//   imports:[TypeOrmModule.forFeature([SeoTag]), PageMediaModule],
//   controllers: [SeoTagController],
//   providers: [SeoTagService]
// })
// export class SeoTagModule {}



import { Module } from '@nestjs/common';
import { SeoTagController } from './seo_tag.controller';
import { SeoTagService } from './seo_tag.service';
import { SeoTag } from './entities/seo_tag.entity';
import { Redirect } from '../redirects/entity/redirect.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PageMediaModule } from '../page-media/page-media.module';


 
@Module({
  // imports:[TypeOrmModule.forFeature([SeoTag])],
  imports:[TypeOrmModule.forFeature([SeoTag, Redirect]), PageMediaModule],
  controllers: [SeoTagController],
  providers: [SeoTagService]
})
export class SeoTagModule {}
