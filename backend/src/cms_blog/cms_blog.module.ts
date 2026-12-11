// // // import { Module } from '@nestjs/common';
// // // import { CmsBlogService } from './cms_blog.service';
// // // import { CmsBlogController } from './cms_blog.controller';
// // // import { TypeOrmModule } from '@nestjs/typeorm';
// // // import { MulterModule } from '@nestjs/platform-express';
// // // import { diskStorage } from 'multer';
// // // import { extname } from 'path';
// // // import { CmsBlog } from './entities/cms_blog.entity';
// // // import { CmsBlogVersion } from './entities/cms_blog_version.entity';

// // // @Module({
// // //   imports: [
// // //     TypeOrmModule.forFeature([CmsBlog , CmsBlogVersion]), // Register the entity here
// // //     MulterModule.register({
// // //       storage: diskStorage({
// // //         destination: './uploads/blog',
// // //         filename: (req, file, cb) => {
// // //           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
// // //           cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
// // //         },
// // //       }),
// // //     }),
// // //   ],
// // //   controllers: [CmsBlogController],
// // //   providers: [CmsBlogService],
// // // })
// // // export class CmsBlogModule {}




// // import { Module } from '@nestjs/common';
// // import { CmsBlogService } from './cms_blog.service';
// // import { CmsBlogController } from './cms_blog.controller';
// // import { TypeOrmModule } from '@nestjs/typeorm';
// // import { MulterModule } from '@nestjs/platform-express';
// // import { diskStorage } from 'multer';
// // import { extname } from 'path';
// // import { CmsBlog } from './entities/cms_blog.entity';
// // import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// // import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
// // import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';

// // @Module({
// //   imports: [
// //     // CmsBlogService injects all four repositories below.
// //     // Register each entity in this module's TypeORM context.
// //     TypeOrmModule.forFeature([
// //       CmsBlog,
// //       CmsBlogVersion,
// //       BlogCategory,
// //       BlogAuthor,
// //     ]),
// //     MulterModule.register({
// //       storage: diskStorage({
// //         destination: './uploads/blog',
// //         filename: (req, file, cb) => {
// //           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
// //           cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
// //         },
// //       }),
// //     }),
// //   ],
// //   controllers: [CmsBlogController],
// //   providers: [CmsBlogService],
// // })
// // export class CmsBlogModule {}




// // import { Module } from '@nestjs/common';
// // import { CmsBlogService } from './cms_blog.service';
// // import { CmsBlogController } from './cms_blog.controller';
// // import { TypeOrmModule } from '@nestjs/typeorm';
// // import { MulterModule } from '@nestjs/platform-express';
// // import { diskStorage } from 'multer';
// // import { extname } from 'path';
// // import { CmsBlog } from './entities/cms_blog.entity';
// // import { CmsBlogVersion } from './entities/cms_blog_version.entity';

// // @Module({
// //   imports: [
// //     TypeOrmModule.forFeature([CmsBlog , CmsBlogVersion]), // Register the entity here
// //     MulterModule.register({
// //       storage: diskStorage({
// //         destination: './uploads/blog',
// //         filename: (req, file, cb) => {
// //           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
// //           cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
// //         },
// //       }),
// //     }),
// //   ],
// //   controllers: [CmsBlogController],
// //   providers: [CmsBlogService],
// // })
// // export class CmsBlogModule {}




// import { Module } from '@nestjs/common';
// import { CmsBlogService } from './cms_blog.service';
// import { CmsBlogController } from './cms_blog.controller';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { MulterModule } from '@nestjs/platform-express';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import { CmsBlog } from './entities/cms_blog.entity';
// import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
// import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';
// import { BlogListingPage } from './entities/blog-listing-page.entity';

// @Module({
//   imports: [
//     // CmsBlogService injects all four repositories below.
//     // Register each entity in this module's TypeORM context.
//     TypeOrmModule.forFeature([
//       CmsBlog,
//       CmsBlogVersion,
//       BlogCategory,
//       BlogAuthor,
//       BlogListingPage,
//     ]),
//     MulterModule.register({
//       storage: diskStorage({
//         destination: './uploads/blog',
//         filename: (req, file, cb) => {
//           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//           cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
//         },
//       }),
//     }),
//   ],
//   controllers: [CmsBlogController],
//   providers: [CmsBlogService],
// })
// export class CmsBlogModule {}




// // import { Module } from '@nestjs/common';
// // import { CmsBlogService } from './cms_blog.service';
// // import { CmsBlogController } from './cms_blog.controller';
// // import { TypeOrmModule } from '@nestjs/typeorm';
// // import { MulterModule } from '@nestjs/platform-express';
// // import { diskStorage } from 'multer';
// // import { extname } from 'path';
// // import { CmsBlog } from './entities/cms_blog.entity';
// // import { CmsBlogVersion } from './entities/cms_blog_version.entity';

// // @Module({
// //   imports: [
// //     TypeOrmModule.forFeature([CmsBlog , CmsBlogVersion]), // Register the entity here
// //     MulterModule.register({
// //       storage: diskStorage({
// //         destination: './uploads/blog',
// //         filename: (req, file, cb) => {
// //           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
// //           cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
// //         },
// //       }),
// //     }),
// //   ],
// //   controllers: [CmsBlogController],
// //   providers: [CmsBlogService],
// // })
// // export class CmsBlogModule {}




// import { Module } from '@nestjs/common';
// import { CmsBlogService } from './cms_blog.service';
// import { CmsBlogController } from './cms_blog.controller';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { MulterModule } from '@nestjs/platform-express';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import { CmsBlog } from './entities/cms_blog.entity';
// import { CmsBlogVersion } from './entities/cms_blog_version.entity';
// import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
// import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';

// @Module({
//   imports: [
//     // CmsBlogService injects all four repositories below.
//     // Register each entity in this module's TypeORM context.
//     TypeOrmModule.forFeature([
//       CmsBlog,
//       CmsBlogVersion,
//       BlogCategory,
//       BlogAuthor,
//     ]),
//     MulterModule.register({
//       storage: diskStorage({
//         destination: './uploads/blog',
//         filename: (req, file, cb) => {
//           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//           cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
//         },
//       }),
//     }),
//   ],
//   controllers: [CmsBlogController],
//   providers: [CmsBlogService],
// })
// export class CmsBlogModule {}




// import { Module } from '@nestjs/common';
// import { CmsBlogService } from './cms_blog.service';
// import { CmsBlogController } from './cms_blog.controller';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { MulterModule } from '@nestjs/platform-express';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import { CmsBlog } from './entities/cms_blog.entity';
// import { CmsBlogVersion } from './entities/cms_blog_version.entity';

// @Module({
//   imports: [
//     TypeOrmModule.forFeature([CmsBlog , CmsBlogVersion]), // Register the entity here
//     MulterModule.register({
//       storage: diskStorage({
//         destination: './uploads/blog',
//         filename: (req, file, cb) => {
//           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//           cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
//         },
//       }),
//     }),
//   ],
//   controllers: [CmsBlogController],
//   providers: [CmsBlogService],
// })
// export class CmsBlogModule {}




import { Module } from '@nestjs/common';
import { CmsBlogService } from './cms_blog.service';
import { CmsBlogController } from './cms_blog.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { CmsBlog } from './entities/cms_blog.entity';
import { CmsBlogVersion } from './entities/cms_blog_version.entity';
import { BlogCategory } from '../blog-taxonomy/entities/blog-category.entity';
import { BlogAuthor } from '../blog-taxonomy/entities/blog-author.entity';
import { BlogListingPage } from './entities/blog-listing-page.entity';
import { SeoTag } from '../seo_tag/entities/seo_tag.entity';

@Module({
  imports: [
    // CmsBlogService injects all four repositories below.
    // Register each entity in this module's TypeORM context.
    TypeOrmModule.forFeature([
      CmsBlog,
      CmsBlogVersion,
      BlogCategory,
      BlogAuthor,
      BlogListingPage,
      SeoTag,
    ]),
    MulterModule.register({
      storage: diskStorage({
        destination: './uploads/blog',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
          cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  ],
  controllers: [CmsBlogController],
  providers: [CmsBlogService],
})
export class CmsBlogModule {}
