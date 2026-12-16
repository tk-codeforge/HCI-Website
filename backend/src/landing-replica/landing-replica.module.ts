import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LandingReplica } from './landing-replica.entity';
import { CmsLandingPage } from '../cms-landing-page/cms-landing-page.entity';
import { EstimatorHomePageModule } from '../estimator-home-page/estimator-home-page.module';
import { LandingReplicaController } from './landing-replica.controller';
import { LandingReplicaService } from './landing-replica.service';
import { ThankYouReplica } from '../thank-you-replica/thank-you-replica.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LandingReplica, CmsLandingPage, ThankYouReplica]), EstimatorHomePageModule],
  controllers: [LandingReplicaController],
  providers: [LandingReplicaService],
})
export class LandingReplicaModule {}
