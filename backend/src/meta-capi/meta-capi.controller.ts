import { Body, Controller, HttpCode, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { MetaCapiService } from './meta-capi.service';

@Controller('meta-capi')
export class MetaCapiController {
  constructor(private readonly capi: MetaCapiService) {}

  @Post('lead')
  @HttpCode(202)
  lead(@Body() body: any, @Req() req: Request) {
    return this.capi.sendLead(body, req);
  }
}