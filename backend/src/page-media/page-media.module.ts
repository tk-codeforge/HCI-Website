import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PageMedia } from './entities/page-media.entity';
import { PageMediaService } from './page-media.service';
import { PageMediaController } from './page-media.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PageMedia])],
  controllers: [PageMediaController],
  providers: [PageMediaService],
  exports: [PageMediaService],
})
export class PageMediaModule {}
