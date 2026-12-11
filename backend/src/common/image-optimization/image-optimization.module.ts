import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ImageOptimizationService } from './image-optimization.service';
import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([MediaAsset]),
  ],
  providers: [
    ImageOptimizationService,
  ],
  exports: [
    ImageOptimizationService,
  ],
})
export class ImageOptimizationModule {}