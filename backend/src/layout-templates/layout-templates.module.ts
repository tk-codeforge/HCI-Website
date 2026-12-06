import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LayoutTemplate } from './entities/layout-template.entity';
import { LayoutTemplatesController } from './layout-templates.controller';
import { LayoutTemplatesService } from './layout-templates.service';

@Module({
  imports: [TypeOrmModule.forFeature([LayoutTemplate])],
  controllers: [LayoutTemplatesController],
  providers: [LayoutTemplatesService],
})
export class LayoutTemplatesModule {}
