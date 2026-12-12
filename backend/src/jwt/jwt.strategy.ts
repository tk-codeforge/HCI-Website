import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { jwtConstants } from './jwt.constants';
import { cookieJwtExtractor } from 'src/auth/utils/session-cookie.util';
import { UserRepository } from 'src/repositories/user.repository';
import { getEffectiveCmsPermissions } from 'src/auth/utils/cms-access.util';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly userRepo: UserRepository) {
    super({
      // jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      jwtFromRequest: ExtractJwt.fromExtractors([ExtractJwt.fromAuthHeaderAsBearerToken(), cookieJwtExtractor]),
      ignoreExpiration: false,
      secretOrKey: jwtConstants.secret,
    });
  }

  async validate(payload: any) {
    // 🌟 FIX: Extract the role from the token and attach it to the request user object

    if (payload?.purpose) throw new UnauthorizedException('Invalid session token.');

    if (!payload?.sub) {
      return { userId: payload.sub, username: payload.username, role: payload.role, cms_permissions: payload.cms_permissions };
    }

    // Check the account on every request so Suspend Access, delete user and role/permission
    // changes apply at once, not only at the next login.
    const user = await this.userRepo.findOne({ where: { id: payload.sub } });
    if (!user) throw new UnauthorizedException('This account no longer exists.');
    if (user.status && user.status !== 'Active') {
      // throw new UnauthorizedException('Your CMS access is suspended. Please contact an administrator.');

      throw new UnauthorizedException({
  statusCode: 401,
  error: 'Unauthorized',
  code: 'ACCOUNT_SUSPENDED',
  message: 'Your CMS access is suspended. Please contact an administrator.',
});

    }
    // return { 
    //   userId: payload.sub, 
    //   username: payload.username,
    //   role: payload.role,
    //   cms_permissions: payload.cms_permissions,
    // };
return {
  userId: user.id,
  username: user.username,
  role: user.role,
  cms_permissions: getEffectiveCmsPermissions(user),
};

  }
}
