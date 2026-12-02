import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstimatorHomePageController } from './estimator-home-page.controller';
import { EstimatorHomePageService } from './estimator-home-page.service';
import { EstimatorHomePage } from './entities/estimator-home-page.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EstimatorHomePage])],
  controllers: [EstimatorHomePageController],
  providers: [EstimatorHomePageService],
})
export class EstimatorHomePageModule {}