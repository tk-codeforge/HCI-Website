// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { EstimatorHomePageController } from './estimator-home-page.controller';
// import { EstimatorHomePageService } from './estimator-home-page.service';
// import { EstimatorHomePage } from './entities/estimator-home-page.entity';

// @Module({
//   imports: [TypeOrmModule.forFeature([EstimatorHomePage])],
//   controllers: [EstimatorHomePageController],
//   providers: [EstimatorHomePageService],
// })
// export class EstimatorHomePageModule {}




import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstimatorHomePageController } from './estimator-home-page.controller';
import { EstimatorHomePageService } from './estimator-home-page.service';
import { EstimatorHomePage } from './entities/estimator-home-page.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EstimatorHomePage])],
  controllers: [EstimatorHomePageController],
  providers: [EstimatorHomePageService],
  exports: [EstimatorHomePageService], // used by the landing-replica module (read-only copy of the page content)
})
export class EstimatorHomePageModule {}