import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { ActivityLogService } from './activity-log.service';

// Admin-only: the log shows every user's work.
@Controller('activity-log')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(Role.Admin)
export class ActivityLogController {
  constructor(private readonly activityLogService: ActivityLogService) {}

  @Get()
  findAll(@Query() query: any) {
    return this.activityLogService.findAll(query);
  }

  @Get('filters')
  filters() {
    return this.activityLogService.getFilterOptions();
  }
}
