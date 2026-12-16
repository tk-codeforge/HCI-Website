import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThankYouReplica } from './thank-you-replica.entity';
import { LandingReplica } from '../landing-replica/landing-replica.entity';
import { CmsContent } from '../cms_content/entities/cms_content.entity';
import { ThankYouReplicaController } from './thank-you-replica.controller';
import { ThankYouReplicaService } from './thank-you-replica.service';

@Module({
  imports: [TypeOrmModule.forFeature([ThankYouReplica, LandingReplica, CmsContent])],
  controllers: [ThankYouReplicaController],
  providers: [ThankYouReplicaService],
})
export class ThankYouReplicaModule {}
