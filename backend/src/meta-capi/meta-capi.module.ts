import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LandingReplica } from '../landing-replica/landing-replica.entity';
import { MetaCapiController } from './meta-capi.controller';
import { MetaCapiService } from './meta-capi.service';

@Module({
  imports: [TypeOrmModule.forFeature([LandingReplica])],
  controllers: [MetaCapiController],
  providers: [MetaCapiService],
})
export class MetaCapiModule {}