import { Body, Controller, Delete, Get, Param, Post, Query, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { LayoutTemplatesService } from './layout-templates.service';

@Controller('layout-templates')
export class LayoutTemplatesController {
  constructor(private readonly service: LayoutTemplatesService) {}

  // CMS users: list the templates (?scope=page|blog)
  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(@Query('scope') scope?: string) {
    return this.service.findAll(scope);
  }

  // CMS users: save the current layout as a template
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() body: any, @Request() req) {
    return this.service.create(body, req.user);
  }

  // Only admins delete (same rule as deleting a CMS page)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
