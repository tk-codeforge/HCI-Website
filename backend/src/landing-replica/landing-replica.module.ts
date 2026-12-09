import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LandingReplica } from './landing-replica.entity';
import { CmsLandingPage } from '../cms-landing-page/cms-landing-page.entity';
import { EstimatorHomePageModule } from '../estimator-home-page/estimator-home-page.module';
import { LandingReplicaController } from './landing-replica.controller';
import { LandingReplicaService } from './landing-replica.service';

@Module({
  imports: [TypeOrmModule.forFeature([LandingReplica, CmsLandingPage]), EstimatorHomePageModule],
  controllers: [LandingReplicaController],
  providers: [LandingReplicaService],
})
export class LandingReplicaModule {}
