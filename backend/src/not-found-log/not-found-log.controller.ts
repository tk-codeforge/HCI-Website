import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { NotFoundLogService } from './not-found-log.service';
import { RecordNotFoundDto, UpdateNotFoundStatusDto } from './dto/record-not-found.dto';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

// Simple per-IP limit for the public endpoint, so nobody can flood the log.
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 30;
const hitsByIp = new Map<string, { count: number; start: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (hitsByIp.size > 5000) {
    hitsByIp.forEach((value, key) => {
      if (now - value.start > WINDOW_MS) hitsByIp.delete(key);
    });
  }
  const entry = hitsByIp.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    hitsByIp.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

@Controller('not-found-log')
export class NotFoundLogController {
  constructor(private readonly notFoundLogService: NotFoundLogService) {}

  // Public - called by the website's 404 page.
  @Post()
  @HttpCode(200)
  record(@Body() dto: RecordNotFoundDto, @Req() req: any) {
    const forwarded = String(req.headers?.['x-forwarded-for'] || '').split(',')[0].trim();
    const ip = forwarded || req.ip || 'unknown';
    if (isRateLimited(ip)) return { logged: false };
    return this.notFoundLogService.record(dto.url, dto.referrer);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(
    @Query('status') status?: string,
    @Query('search') search?: string,
    @Query('sort') sort?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.notFoundLogService.findAll({ status, search, sort, page, limit });
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateNotFoundStatusDto,
  ) {
    return this.notFoundLogService.updateStatus(id, dto.status);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.notFoundLogService.remove(id);
  }
}
