import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Request,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PinterestService } from './pinterest.service';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';

@ApiTags('Pinterest')
@Controller('pinterest')
export class PinterestController {
  constructor(private readonly pinterestService: PinterestService) {}

  /** Accessible to authenticated CMS administrators/editors. */
  @Get('status')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Check whether the HCI Pinterest account is connected' })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin, Role.Editor)
  getStatus() {
    return this.pinterestService.getStatus();
  }

  /** Only an Admin can connect/replace the shared HCI Pinterest account. */
  @Get('connect')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Start Pinterest OAuth for the HCI account' })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  startConnect(@Query('returnTo') returnTo: string, @Request() req: any) {
    return this.pinterestService.startConnect(returnTo, req.user?.username);
  }

  /**
   * Pinterest redirects here. This route intentionally has no JWT guard because
   * the redirect is initiated by Pinterest; a one-time state value protects it.
   */
  @Get('callback')
  @ApiOperation({ summary: 'Pinterest OAuth callback' })
  async oauthCallback(
    @Query('code') code: string,
    @Query('state') state: string,
    @Query('error') oauthError: string,
    @Res() response: Response,
  ) {
    let returnTo = '/cms/blog';

    try {
      const consumed = await this.pinterestService.consumeOAuthState(state);
      returnTo = consumed.returnTo;

      if (oauthError) {
        return response.redirect(
          302,
          this.pinterestService.buildFrontendReturnUrl(returnTo, 'denied'),
        );
      }

      if (!code) {
        return response.redirect(
          302,
          this.pinterestService.buildFrontendReturnUrl(returnTo, 'error'),
        );
      }

      await this.pinterestService.exchangeAuthorizationCode(code, consumed.requestedBy);
      return response.redirect(
        302,
        this.pinterestService.buildFrontendReturnUrl(returnTo, 'connected'),
      );
    } catch (error) {
      // Do not leak Pinterest credentials or raw provider responses in the URL.
      return response.redirect(
        302,
        this.pinterestService.buildFrontendReturnUrl(returnTo, 'error'),
      );
    }
  }

  @Get('boards')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List boards belonging to the connected HCI Pinterest account' })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin, Role.Editor)
  getBoards() {
    return this.pinterestService.getBoards();
  }

  @Post('pins')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create an image Pin on a selected Pinterest board' })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin, Role.Editor)
  createPin(@Body() body: any, @Request() req: any) {
    return this.pinterestService.createPin(body, req.user?.username);
  }

  @Get('pins')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Pin history (optionally filtered by imageUrl)' })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin, Role.Editor)
  getPins(@Query('imageUrl') imageUrl: string, @Query('limit') limit: string) {
    return imageUrl
      ? this.pinterestService.findPinsForImage(imageUrl)
      : this.pinterestService.getPinHistory(Number(limit));
  }

  /** Only an Admin can disconnect the shared HCI Pinterest account. */
  @Post('disconnect')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Disconnect the HCI Pinterest account' })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  disconnect() {
    return this.pinterestService.disconnect();
  }
}
