import { Controller, Delete, Get, Param, ParseIntPipe, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { ensureCmsDeletePermission } from '../auth/utils/cms-access.util';
import { TrashService } from './trash.service';

@Controller('trash')
@UseGuards(AuthGuard('jwt'))
export class TrashController {
  constructor(private readonly trashService: TrashService) {}

  // Anyone allowed to delete CMS content may look at the Trash and restore from it.
  @Get()
  list(@Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.trashService.list();
  }

  @Post(':type/:id/restore')
  restore(@Param('type') type: string, @Param('id', ParseIntPipe) id: number, @Request() req) {
    ensureCmsDeletePermission(req.user);
    return this.trashService.restore(type, id);
  }

  // Deleting forever is Admin-only (same rule as deleting a page today).
  @UseGuards(RolesGuard)
  @Roles(Role.Admin)
  @Delete(':type/:id')
  deleteForever(@Param('type') type: string, @Param('id', ParseIntPipe) id: number) {
    return this.trashService.deleteForever(type, id);
  }

  @UseGuards(RolesGuard)
  @Roles(Role.Admin)
  @Delete()
  emptyTrash() {
    return this.trashService.emptyTrash();
  }
}
