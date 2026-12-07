import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrandPartner } from './entities/brand-partner.entity';
import { BrandPartnerSetting } from './entities/brand-partner-setting.entity';
import { BrandPartnersController } from './brand-partners.controller';
import { BrandPartnersService } from './brand-partners.service';

@Module({
  imports: [TypeOrmModule.forFeature([BrandPartner, BrandPartnerSetting])],
  controllers: [BrandPartnersController],
  providers: [BrandPartnersService],
})
export class BrandPartnersModule {}
