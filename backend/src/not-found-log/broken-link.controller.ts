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
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { BrokenLinkCheckerService } from './broken-link-checker.service';
import { UpdateBrokenLinkStatusDto } from './dto/broken-link.dto';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';

/**
 * Broken Link Checker - lives under /not-found-log so the CMS 404 Log screen and
 * the SEO role's existing "not-found-log" access cover it without any extra setup.
 */
@UseGuards(AuthGuard('jwt'))
@Controller('not-found-log/broken-links')
export class BrokenLinkController {
  constructor(private readonly checker: BrokenLinkCheckerService) {}

  @Get()
  findAll(
    @Query('result') result?: string,
    @Query('status') status?: string,
    @Query('source_type') sourceType?: string,
    @Query('search') search?: string,
    @Query('sort') sort?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.checker.findAll({ result, status, source_type: sourceType, search, sort, page, limit });
  }

  @Get('status')
  status() {
    return this.checker.getStatus();
  }

  // Starts a scan in the background; the screen polls GET /status for progress.
  @Post('scan')
  @HttpCode(200)
  scan(@Request() req) {
    const who = req.user?.email || req.user?.username || req.user?.name || (req.user?.id ? `user #${req.user.id}` : '');
    return this.checker.startScan('manual', who);
  }

  @Patch(':id/status')
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBrokenLinkStatusDto) {
    return this.checker.updateStatus(id, dto.status);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.checker.remove(id);
  }
}
