import {
  BadRequestException,
  Controller,
  ForbiddenException,
  Post,
  Body,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Role } from '../auth/enums/role.enum';

/**
 * Permission check used by the Next.js revalidation routes.
 * The JWT strategy validates the signature, expiry, and current user status.
 * Cache operations themselves remain in Next.js where the Next cache lives.
 */
@Controller('cms-cache')
export class CmsCacheController {
  @Post('authorize')
  @UseGuards(AuthGuard('jwt'))
  authorize(@Body('scope') scope: string, @Request() request: any) {
    if (scope !== 'content' && scope !== 'site') {
      throw new BadRequestException('Cache scope must be "content" or "site".');
    }

    const role = request.user?.role;
    const cmsRoles = [Role.Admin, Role.Editor, Role.Writer, Role.SEO];
    if (!cmsRoles.includes(role)) {
      throw new ForbiddenException('A CMS account is required to refresh content cache.');
    }

    // Only an Admin can invalidate all page/layout cache from the manual button.
    if (scope === 'site' && role !== Role.Admin) {
      throw new ForbiddenException('Only an Admin can clear the entire website cache.');
    }

    return { ok: true, scope, role };
  }
}
