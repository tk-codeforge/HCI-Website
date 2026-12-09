import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PinterestController } from './pinterest.controller';
import { PinterestService } from './pinterest.service';
import { PinterestConnection } from './entities/pinterest-connection.entity';
import { PinterestOAuthState } from './entities/pinterest-oauth-state.entity';
import { PinterestPinLog } from './entities/pinterest-pin-log.entity';

@Module({
  imports: [
    HttpModule.register({ timeout: 20000 }),
    TypeOrmModule.forFeature([PinterestConnection, PinterestOAuthState, PinterestPinLog]),
  ],
  controllers: [PinterestController],
  providers: [PinterestService],
  exports: [PinterestService],
})
export class PinterestModule {}
