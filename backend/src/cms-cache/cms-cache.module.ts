import { Module } from '@nestjs/common';
import { CmsCacheController } from './cms-cache.controller';

@Module({
  controllers: [CmsCacheController],
})
export class CmsCacheModule {}
