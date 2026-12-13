// // src/auth/auth.controller.ts

// import { Controller, Post, Get, Body, Req, Res } from '@nestjs/common';
// import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
// import { Request, Response } from 'express';
// import { AuthService } from './auth.service';
// import { TwoFactorService } from './two-factor.service';
// import { RegisterUserDto } from './dto/register.dto';
// import { LoginUserDto } from './dto/login.dto';
// import { DisableTwoFactorDto, EnableTwoFactorDto, VerifyTwoFactorDto } from './dto/two-factor.dto';
// import { SESSION_COOKIE_NAME, readCookie, sessionCookieOptions } from 'src/auth/utils/session-cookie.util';
 

// @ApiTags('Authentication')
// @Controller('auth')
// export class AuthController {
//   // constructor(private readonly authService: AuthService) {}

//   constructor(
//    private readonly authService: AuthService,
//     private readonly twoFactorService: TwoFactorService,
//   ) {}

//   private withSessionCookie(res: Response, result: any) {
//     if (result?.body && result?.sessionMs) {
//       res.cookie(SESSION_COOKIE_NAME, result.body.accessToken, sessionCookieOptions(result.sessionMs));
//       return result.body;
//     }
//     return result; // e.g. { twoFactorRequired: true, challengeToken }
//   }

//   private tokenFrom(req: Request): string | null {
//     const h = req.headers.authorization || '';
//     if (/^Bearer\s+/i.test(h)) return h.replace(/^Bearer\s+/i, '').trim();
//     return readCookie(req, SESSION_COOKIE_NAME);
//   }

//   @ApiOperation({ summary: 'User login' })
//   // @ApiResponse({ status: 200, description: 'User logged in successfully.' })
//   @ApiResponse({ status: 200, description: 'User logged in successfully, or a second step is required.' })
//   @ApiResponse({ status: 401, description: 'Invalid credentials.' })
//   @ApiResponse({ status: 429, description: 'Account temporarily locked after too many failed attempts.' })
//   @Post('login')
//   // login(@Body() loginDto: LoginUserDto) {
//   //   return this.authService.login(loginDto);

//   async login(@Body() loginDto: LoginUserDto, @Res({ passthrough: true }) res: Response) {
//     return this.withSessionCookie(res, await this.authService.login(loginDto));
//   }

//   @ApiOperation({ summary: 'Second login step: Google Authenticator code (or recovery code)' })
//   @Post('2fa/verify')
//   async verifyTwoFactor(@Body() dto: VerifyTwoFactorDto, @Res({ passthrough: true }) res: Response) {
//     return this.withSessionCookie(res, await this.authService.verifyTwoFactorLogin(dto.challengeToken, dto.code));
//   }

//   @ApiOperation({ summary: 'Two-step verification status of the logged-in user' })
//   @Get('2fa/status')
//   async twoFactorStatus(@Req() req: Request) {
//     const { userId } = await this.authService.resolveSetupUser(this.tokenFrom(req));
//     return this.twoFactorService.status(userId);
//   }

//   @ApiOperation({ summary: 'Start Google Authenticator setup (returns QR code + manual key)' })
//   @Post('2fa/setup')
//   async startSetup(@Req() req: Request) {
//     const { userId } = await this.authService.resolveSetupUser(this.tokenFrom(req));
//     return this.twoFactorService.startSetup(userId);
//   }

//   @ApiOperation({ summary: 'Confirm setup with the first 6-digit code' })
//   @Post('2fa/enable')
//   async enable(@Body() dto: EnableTwoFactorDto, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
//     const { userId, viaSetupToken } = await this.authService.resolveSetupUser(this.tokenFrom(req));
//     const { recoveryCodes } = await this.twoFactorService.confirmSetup(userId, dto.code);
//     if (viaSetupToken) {
//       // mandatory-2FA flow: setup finished, so this also completes the login
//       const session: any = this.withSessionCookie(res, await this.authService.finishSetupLogin(userId));
//       return { ...session, recoveryCodes };
//     }
//     return { message: 'Two-step verification is now on.', recoveryCodes };
//   }

//   @ApiOperation({ summary: 'Turn two-step verification off (needs password + a current code)' })
//   @Post('2fa/disable')
//   async disable(@Body() dto: DisableTwoFactorDto, @Req() req: Request) {
//     const { userId, viaSetupToken } = await this.authService.resolveSetupUser(this.tokenFrom(req));
//     if (viaSetupToken) return { message: 'Not available during setup.' };
//     return this.twoFactorService.disable(userId, dto.password, dto.code);
//   }

//   @ApiOperation({ summary: 'Log out: clears the protected session cookie' })
//   @Post('logout')
//   logout(@Res({ passthrough: true }) res: Response) {
//     const { maxAge, ...opts } = sessionCookieOptions();
//     res.clearCookie(SESSION_COOKIE_NAME, opts);
//     return { message: 'Logged out' };
//   }

//   @ApiOperation({ summary: 'User registration' })
//   @ApiResponse({ status: 201, description: 'User registered successfully.' })
//   @ApiResponse({ status: 409, description: 'User already exists.' })
//   @Post('register')
//   register(@Body() registerDto: RegisterUserDto) {
//     return this.authService.register(registerDto);
//   }
// }





// src/auth/auth.controller.ts

import { Controller, Post, Get, Body, Req, Res, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { TwoFactorService } from './two-factor.service';
import { RegisterUserDto } from './dto/register.dto';
import { LoginUserDto } from './dto/login.dto';
import { DisableTwoFactorDto, EnableTwoFactorDto, VerifyTwoFactorDto } from './dto/two-factor.dto';
import { SESSION_COOKIE_NAME, readCookie, sessionCookieOptions } from 'src/auth/utils/session-cookie.util';
 

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  // constructor(private readonly authService: AuthService) {}

  constructor(
   private readonly authService: AuthService,
    private readonly twoFactorService: TwoFactorService,
  ) {}

  private withSessionCookie(res: Response, result: any) {
    if (result?.body && result?.sessionMs) {
      res.cookie(SESSION_COOKIE_NAME, result.body.accessToken, sessionCookieOptions(result.sessionMs));
      return result.body;
    }
    return result; // e.g. { twoFactorRequired: true, challengeToken }
  }

  private tokenFrom(req: Request): string | null {
    const h = req.headers.authorization || '';
    if (/^Bearer\s+/i.test(h)) return h.replace(/^Bearer\s+/i, '').trim();
    return readCookie(req, SESSION_COOKIE_NAME);
  }

  @ApiOperation({ summary: 'User login' })
  // @ApiResponse({ status: 200, description: 'User logged in successfully.' })
  @ApiResponse({ status: 200, description: 'User logged in successfully, or a second step is required.' })
  @ApiResponse({ status: 401, description: 'Invalid credentials.' })
  @ApiResponse({ status: 429, description: 'Account temporarily locked after too many failed attempts.' })
  @Post('login')
  // login(@Body() loginDto: LoginUserDto) {
  //   return this.authService.login(loginDto);

  async login(@Body() loginDto: LoginUserDto, @Res({ passthrough: true }) res: Response) {
    return this.withSessionCookie(res, await this.authService.login(loginDto));
  }

  @ApiOperation({ summary: 'Second login step: Google Authenticator code (or recovery code)' })
  @Post('2fa/verify')
  async verifyTwoFactor(@Body() dto: VerifyTwoFactorDto, @Res({ passthrough: true }) res: Response) {
    return this.withSessionCookie(res, await this.authService.verifyTwoFactorLogin(dto.challengeToken, dto.code));
  }

  @ApiOperation({ summary: 'Two-step verification status of the logged-in user' })
  @Get('2fa/status')
  async twoFactorStatus(@Req() req: Request) {
    const { userId } = await this.authService.resolveSetupUser(this.tokenFrom(req));
    return this.twoFactorService.status(userId);
  }

  @ApiOperation({ summary: 'Start Google Authenticator setup (returns QR code + manual key)' })
  @Post('2fa/setup')
  async startSetup(@Req() req: Request) {
    const { userId, viaSetupToken } = await this.authService.resolveSetupUser(this.tokenFrom(req));
    // Setup is only part of the forced login step. Users cannot switch 2FA on themselves; an Admin does it.
    if (!viaSetupToken) throw new ForbiddenException('Only an administrator can turn on two-step verification.');
    return this.twoFactorService.startSetup(userId);
  }

  @ApiOperation({ summary: 'Confirm setup with the first 6-digit code' })
  @Post('2fa/enable')
  async enable(@Body() dto: EnableTwoFactorDto, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const { userId, viaSetupToken } = await this.authService.resolveSetupUser(this.tokenFrom(req));
    if (!viaSetupToken) throw new ForbiddenException('Only an administrator can turn on two-step verification.');
    const { recoveryCodes } = await this.twoFactorService.confirmSetup(userId, dto.code);
    if (viaSetupToken) {
      // mandatory-2FA flow: setup finished, so this also completes the login
      const session: any = this.withSessionCookie(res, await this.authService.finishSetupLogin(userId));
      return { ...session, recoveryCodes };
    }
    return { message: 'Two-step verification is now on.', recoveryCodes };
  }

  @ApiOperation({ summary: 'Turn two-step verification off (needs password + a current code)' })
  @Post('2fa/disable')
  async disable(@Body() dto: DisableTwoFactorDto, @Req() req: Request) {
    await this.authService.resolveSetupUser(this.tokenFrom(req));
    // Turning 2FA off is admin-only: CMS > Team Management (switch off or Reset authenticator).
    throw new ForbiddenException('Only an administrator can turn off two-step verification.');
  }

  @ApiOperation({ summary: 'Log out: clears the protected session cookie' })
  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    const { maxAge, ...opts } = sessionCookieOptions();
    res.clearCookie(SESSION_COOKIE_NAME, opts);
    return { message: 'Logged out' };
  }

  @ApiOperation({ summary: 'User registration' })
  @ApiResponse({ status: 201, description: 'User registered successfully.' })
  @ApiResponse({ status: 409, description: 'User already exists.' })
  @Post('register')
  register(@Body() registerDto: RegisterUserDto) {
    return this.authService.register(registerDto);
  }
}
