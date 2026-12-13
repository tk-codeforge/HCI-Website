// import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
// import * as crypto from 'crypto';
// import * as bcrypt from 'bcryptjs';
// import { UserRepository } from 'src/repositories/user.repository';
// import { User } from 'src/entities/user.entity';
// import { buildOtpAuthUrl, generateTotpSecret, verifyTotp } from 'src/auth/utils/totp.util';
// import { decryptSecret, encryptSecret } from 'src/auth/utils/secret-crypto.util';

// export const TWO_FACTOR_ISSUER = process.env.TWO_FACTOR_ISSUER || 'HC Interior CMS';

// // columns that are `select: false` on the entity and must be asked for explicitly
// export const SECURITY_COLUMNS = [
//   'u.twoFactorEnabled',
//   'u.twoFactorSecret',
//   'u.twoFactorPendingSecret',
//   'u.twoFactorRecoveryCodes',
//   'u.twoFactorLastStep',
//   'u.failedLoginAttempts',
//   'u.lockedUntil',
//   'u.password',
// ];

// const sha = (v: string) => crypto.createHash('sha256').update(v).digest('hex');
// const normalizeRecovery = (v: string) => String(v || '').toLowerCase().replace(/[^a-f0-9]/g, '');

// @Injectable()
// export class TwoFactorService {
//   constructor(private readonly userRepo: UserRepository) {}

//   /** Loads a user including the hidden security columns. */
//   loadSecurityUser(where: { id?: number; email?: string; username?: string }): Promise<User | null> {
//     const qb = this.userRepo.createQueryBuilder('u').addSelect(SECURITY_COLUMNS);
//     if (where.id) qb.where('u.id = :id', { id: where.id });
//     else if (where.email) qb.where('u.email = :email', { email: where.email });
//     else if (where.username) qb.where('u.username = :username', { username: where.username });
//     else return Promise.resolve(null);
//     return qb.getOne();
//   }

//   private async qrDataUrl(url: string): Promise<string | null> {
//     try {
//       // Optional dependency: `npm i qrcode`. Without it the app still works (manual key entry).
//       // eslint-disable-next-line @typescript-eslint/no-var-requires
//       const QR = require('qrcode');
//       return await QR.toDataURL(url, { margin: 1, width: 220 });
//     } catch {
//       return null;
//     }
//   }

//   async status(userId: number) {
//     const user = await this.loadSecurityUser({ id: userId });
//     return {
//       enabled: !!user?.twoFactorEnabled,
//       recoveryCodesLeft: Array.isArray(user?.twoFactorRecoveryCodes) ? user!.twoFactorRecoveryCodes!.length : 0,
//     };
//   }

//   /** Step 1: create a secret and show the QR code. Nothing is active until confirmSetup(). */
//   async startSetup(userId: number) {
//     const user = await this.loadSecurityUser({ id: userId });
//     if (!user) throw new UnauthorizedException();
//     if (user.twoFactorEnabled) {
//       throw new BadRequestException('Two-step verification is already on. Turn it off first to set it up again.');
//     }
//     const secret = generateTotpSecret();
//     await this.userRepo.update(userId, { twoFactorPendingSecret: encryptSecret(secret) } as any);
//     const otpauthUrl = buildOtpAuthUrl({
//       secret,
//       account: user.email || user.username,
//       issuer: TWO_FACTOR_ISSUER,
//     });
//     return { secret, otpauthUrl, qrDataUrl: await this.qrDataUrl(otpauthUrl), issuer: TWO_FACTOR_ISSUER };
//   }

//   /** Step 2: user types the first 6-digit code from Google Authenticator. */
//   async confirmSetup(userId: number, code: string): Promise<{ recoveryCodes: string[] }> {
//     const user = await this.loadSecurityUser({ id: userId });
//     if (!user) throw new UnauthorizedException();
//     if (user.twoFactorEnabled) throw new BadRequestException('Two-step verification is already on.');
//     if (!user.twoFactorPendingSecret) throw new BadRequestException('Start the setup first to get a QR code.');

//     const step = verifyTotp(decryptSecret(user.twoFactorPendingSecret), code);
//     if (step === null) throw new BadRequestException('That code is not correct. Check the code in Google Authenticator and try again.');

//     const plain = Array.from({ length: 8 }, () => {
//       const h = crypto.randomBytes(5).toString('hex');
//       return `${h.slice(0, 5)}-${h.slice(5)}`;
//     });
//     await this.userRepo.update(userId, {
//       twoFactorEnabled: true,
//       twoFactorSecret: user.twoFactorPendingSecret,
//       twoFactorPendingSecret: null,
//       twoFactorRecoveryCodes: plain.map((c) => sha(normalizeRecovery(c))),
//       twoFactorLastStep: String(step),
//     } as any);
//     return { recoveryCodes: plain }; // shown once, only hashes are stored
//   }

//   /**
//    * Checks a login code: a 6-digit authenticator code, or a one-time recovery code.
//    * Returns true/false; the caller counts failures towards the account lock.
//    */
//   async verifyLoginCode(user: User, code: string): Promise<boolean> {
//     if (!user.twoFactorEnabled || !user.twoFactorSecret) return false;
//     const raw = String(code || '').trim();

//     if (/^\d{3}\s?\d{3}$/.test(raw)) {
//       const step = verifyTotp(decryptSecret(user.twoFactorSecret), raw);
//       if (step === null) return false;
//       if (user.twoFactorLastStep !== null && user.twoFactorLastStep !== undefined && step <= Number(user.twoFactorLastStep)) {
//         return false; // this code (or an older one) was already used
//       }
//       await this.userRepo.update(user.id, { twoFactorLastStep: String(step) } as any);
//       return true;
//     }

//     const wanted = sha(normalizeRecovery(raw));
//     const codes = Array.isArray(user.twoFactorRecoveryCodes) ? user.twoFactorRecoveryCodes : [];
//     if (normalizeRecovery(raw).length !== 10 || !codes.includes(wanted)) return false;
//     await this.userRepo.update(user.id, { twoFactorRecoveryCodes: codes.filter((c) => c !== wanted) } as any);
//     return true;
//   }

//   async disable(userId: number, password: string, code: string) {
//     const user = await this.loadSecurityUser({ id: userId });
//     if (!user || !user.twoFactorEnabled) throw new BadRequestException('Two-step verification is not on.');
//     const isHashed = /^\$2[aby]\$/.test(user.password);
//     const okPassword = isHashed
//       ? await bcrypt.compare(password, user.password).catch(() => false)
//       : password === user.password;
//     if (!okPassword) throw new UnauthorizedException('Password is not correct.');
//     if (!(await this.verifyLoginCode(user, code))) throw new UnauthorizedException('That code is not correct.');
//     await this.userRepo.update(userId, {
//       twoFactorEnabled: false,
//       twoFactorSecret: null,
//       twoFactorPendingSecret: null,
//       twoFactorRecoveryCodes: null,
//       twoFactorLastStep: null,
//     } as any);
//     return { message: 'Two-step verification turned off.' };
//   }
// }




import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as crypto from 'crypto';
import * as bcrypt from 'bcryptjs';
import { UserRepository } from 'src/repositories/user.repository';
import { User } from 'src/entities/user.entity';
import { buildOtpAuthUrl, generateTotpSecret, verifyTotp } from 'src/auth/utils/totp.util';
import { decryptSecret, encryptSecret } from 'src/auth/utils/secret-crypto.util';

export const TWO_FACTOR_ISSUER = process.env.TWO_FACTOR_ISSUER || 'HC Interior CMS';

// columns that are `select: false` on the entity and must be asked for explicitly
export const SECURITY_COLUMNS = [
  'u.twoFactorEnabled',
  'u.twoFactorSecret',
  'u.twoFactorPendingSecret',
  'u.twoFactorRecoveryCodes',
  'u.twoFactorLastStep',
  'u.failedLoginAttempts',
  'u.lockedUntil',
  'u.password',
];

const sha = (v: string) => crypto.createHash('sha256').update(v).digest('hex');
const normalizeRecovery = (v: string) => String(v || '').toLowerCase().replace(/[^a-f0-9]/g, '');

@Injectable()
export class TwoFactorService {
  constructor(private readonly userRepo: UserRepository) {}

  /** Loads a user including the hidden security columns. */
  loadSecurityUser(where: { id?: number; email?: string; username?: string }): Promise<User | null> {
    const qb = this.userRepo.createQueryBuilder('u').addSelect(SECURITY_COLUMNS);
    if (where.id) qb.where('u.id = :id', { id: where.id });
    else if (where.email) qb.where('u.email = :email', { email: where.email });
    else if (where.username) qb.where('u.username = :username', { username: where.username });
    else return Promise.resolve(null);
    return qb.getOne();
  }

  private async qrDataUrl(url: string): Promise<string | null> {
    try {
      // Optional dependency: `npm i qrcode`. Without it the app still works (manual key entry).
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const QR = require('qrcode');
      return await QR.toDataURL(url, { margin: 1, width: 220 });
    } catch {
      return null;
    }
  }

  async status(userId: number) {
    const user = await this.loadSecurityUser({ id: userId });
    return {
      enabled: !!user?.twoFactorEnabled,
      recoveryCodesLeft: Array.isArray(user?.twoFactorRecoveryCodes) ? user!.twoFactorRecoveryCodes!.length : 0,
    };
  }

  /** Step 1: create a secret and show the QR code. Nothing is active until confirmSetup(). */
  async startSetup(userId: number) {
    const user = await this.loadSecurityUser({ id: userId });
    if (!user) throw new UnauthorizedException();
    if (user.twoFactorEnabled) {
      throw new BadRequestException('Two-step verification is already on. Turn it off first to set it up again.');
    }
    const secret = generateTotpSecret();
    await this.userRepo.update(userId, { twoFactorPendingSecret: encryptSecret(secret) } as any);
    const otpauthUrl = buildOtpAuthUrl({
      secret,
      account: user.email || user.username,
      issuer: TWO_FACTOR_ISSUER,
    });
    return { secret, otpauthUrl, qrDataUrl: await this.qrDataUrl(otpauthUrl), issuer: TWO_FACTOR_ISSUER };
  }

  /** Step 2: user types the first 6-digit code from Google Authenticator. */
  async confirmSetup(userId: number, code: string): Promise<{ recoveryCodes: string[] }> {
    const user = await this.loadSecurityUser({ id: userId });
    if (!user) throw new UnauthorizedException();
    if (user.twoFactorEnabled) throw new BadRequestException('Two-step verification is already on.');
    if (!user.twoFactorPendingSecret) throw new BadRequestException('Start the setup first to get a QR code.');

    const step = verifyTotp(decryptSecret(user.twoFactorPendingSecret), code);
    if (step === null) throw new BadRequestException('That code is not correct. Check the code in Google Authenticator and try again.');

    const plain = Array.from({ length: 8 }, () => {
      const h = crypto.randomBytes(5).toString('hex');
      return `${h.slice(0, 5)}-${h.slice(5)}`;
    });
    await this.userRepo.update(userId, {
      twoFactorEnabled: true,
      twoFactorRequired: true, // keeps the admin switch in Team Management in sync
      twoFactorSecret: user.twoFactorPendingSecret,
      twoFactorPendingSecret: null,
      twoFactorRecoveryCodes: plain.map((c) => sha(normalizeRecovery(c))),
      twoFactorLastStep: String(step),
    } as any);
    return { recoveryCodes: plain }; // shown once, only hashes are stored
  }

  /**
   * Checks a login code: a 6-digit authenticator code, or a one-time recovery code.
   * Returns true/false; the caller counts failures towards the account lock.
   */
  async verifyLoginCode(user: User, code: string): Promise<boolean> {
    if (!user.twoFactorEnabled || !user.twoFactorSecret) return false;
    const raw = String(code || '').trim();

    if (/^\d{3}\s?\d{3}$/.test(raw)) {
      const step = verifyTotp(decryptSecret(user.twoFactorSecret), raw);
      if (step === null) return false;
      if (user.twoFactorLastStep !== null && user.twoFactorLastStep !== undefined && step <= Number(user.twoFactorLastStep)) {
        return false; // this code (or an older one) was already used
      }
      await this.userRepo.update(user.id, { twoFactorLastStep: String(step) } as any);
      return true;
    }

    const wanted = sha(normalizeRecovery(raw));
    const codes = Array.isArray(user.twoFactorRecoveryCodes) ? user.twoFactorRecoveryCodes : [];
    if (normalizeRecovery(raw).length !== 10 || !codes.includes(wanted)) return false;
    await this.userRepo.update(user.id, { twoFactorRecoveryCodes: codes.filter((c) => c !== wanted) } as any);
    return true;
  }

  async disable(userId: number, password: string, code: string) {
    const user = await this.loadSecurityUser({ id: userId });
    if (!user || !user.twoFactorEnabled) throw new BadRequestException('Two-step verification is not on.');
    const isHashed = /^\$2[aby]\$/.test(user.password);
    const okPassword = isHashed
      ? await bcrypt.compare(password, user.password).catch(() => false)
      : password === user.password;
    if (!okPassword) throw new UnauthorizedException('Password is not correct.');
    if (!(await this.verifyLoginCode(user, code))) throw new UnauthorizedException('That code is not correct.');
    await this.userRepo.update(userId, {
      twoFactorEnabled: false,
      twoFactorRequired: false, // keeps the admin switch in Team Management in sync
      twoFactorSecret: null,
      twoFactorPendingSecret: null,
      twoFactorRecoveryCodes: null,
      twoFactorLastStep: null,
    } as any);
    return { message: 'Two-step verification turned off.' };
  }
}
