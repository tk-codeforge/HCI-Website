// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { NotFoundLog } from './not-found-log.entity';
// import { Redirect } from '../redirects/entity/redirect.entity';
// import { NotFoundLogController } from './not-found-log.controller';
// import { NotFoundLogService } from './not-found-log.service';

// @Module({
//   imports: [TypeOrmModule.forFeature([NotFoundLog, Redirect])],
//   controllers: [NotFoundLogController],
//   providers: [NotFoundLogService],
// })
// export class NotFoundLogModule {}




import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotFoundLog } from './not-found-log.entity';
import { Redirect } from '../redirects/entity/redirect.entity';
import { NotFoundLogController } from './not-found-log.controller';
import { NotFoundLogService } from './not-found-log.service';
import { BrokenLink } from './broken-link.entity';
import { LinkScanRun } from './link-scan-run.entity';
import { BrokenLinkController } from './broken-link.controller';
import { BrokenLinkCheckerService } from './broken-link-checker.service';

@Module({
  imports: [TypeOrmModule.forFeature([NotFoundLog, Redirect, BrokenLink, LinkScanRun])],
  controllers: [NotFoundLogController, BrokenLinkController],
  providers: [NotFoundLogService, BrokenLinkCheckerService],
})
export class NotFoundLogModule {}
