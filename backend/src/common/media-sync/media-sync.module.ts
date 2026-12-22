import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CmsParentChildModule } from '../../cms_parent_child/cms_parent_child.module';
import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';
import { MediaMetaService } from './media-meta.service';
import { MediaSyncController } from './media-sync.controller';
import { MediaSyncInterceptor } from './media-sync.interceptor';

@Module({
  imports: [TypeOrmModule.forFeature([MediaAsset]), CmsParentChildModule],
  controllers: [MediaSyncController],
  providers: [MediaMetaService, { provide: APP_INTERCEPTOR, useClass: MediaSyncInterceptor }],
})
export class MediaSyncModule {}
