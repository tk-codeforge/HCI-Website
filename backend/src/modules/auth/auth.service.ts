// // import {
// //     ConflictException,
// //     Injectable,
// //     InternalServerErrorException,
// //     UnauthorizedException,
// // } from '@nestjs/common';
// // import { JwtService } from '@nestjs/jwt';
// // import { LoginUserDto } from './dto/login.dto';
// // import { RegisterUserDto } from './dto/register.dto';
// // import { UserRepository } from 'src/repositories/user.repository';
// // import * as bcrypt from 'bcryptjs';
// // import { getEffectiveCmsPermissions, normalizeSessionHours } from 'src/auth/utils/cms-access.util';

// // @Injectable()
// // export class AuthService {
// //     constructor(
// //         private readonly userRepo: UserRepository,
// //         private readonly jwtService: JwtService,
// //     ) { }

// //     async login(loginDto: LoginUserDto) {
// //         const { email, username, password } = loginDto;
// //         const user = await this.userRepo.findOne({
// //             where: email ? { email } : { username },
// //         });

// //         if (!user) {
// //             throw new UnauthorizedException('Invalid credentials');
// //         }

// //         // const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

// //         // if (!isPasswordValid && password !== user.password) {

// //         const isHashed = /^\$2[aby]\$/.test(user.password);
// // const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

// // if (!isPasswordValid && (isHashed || password !== user.password)) {
// //             throw new UnauthorizedException('Invalid credentials');
// //         }

// //         if (user.status && user.status !== 'Active') {
// //             throw new UnauthorizedException({
// //     statusCode: 401,
// //     error: 'Unauthorized',
// //     code: 'ACCOUNT_SUSPENDED',
// //     message: 'Your CMS access is suspended. Please contact an administrator.',
// // });
// //         }

// //         const cmsPermissions = getEffectiveCmsPermissions(user);

// //         // 🌟 FIX: Inject the role into the JWT Token payload!
// //         const payload = { 
// //             username: user.username, 
// //             sub: user.id,
// //             role: user.role || 'User', // Default to User if none exists
// //             cms_permissions: cmsPermissions,
// //         };
// //         // const token = this.jwtService.sign(payload);

// //          const sessionHours = normalizeSessionHours(user.session_timeout_hours);
// //         const token = this.jwtService.sign(payload, { expiresIn: `${sessionHours}h` });

// //         const { password: _, ...userWithoutPassword } = user;

// //         return {
// //             message: 'Login successful',
// //             user: {
// //                 ...userWithoutPassword,
// //                 cms_permissions: cmsPermissions,
// //             },
// //             accessToken: token,
// //         };
// //     }

// //     async register(registerDto: RegisterUserDto) {
// //         try {
// //             const existingUser = await this.userRepo.findOne({
// //                 where: [{ email: registerDto.email }, { username: registerDto.username }],
// //             });

// //             if (existingUser) {
// //                 throw new ConflictException('User with this email or username already exists.');
// //             }

// //             const hashedPassword = await bcrypt.hash(registerDto.password, 10);
// //             const newUser = {
// //                 ...registerDto,
// //                 password: hashedPassword,
// //                 createdAt: new Date(),
// //                 updatedAt: new Date(),
// //             };

// //             const user = this.userRepo.create(newUser);
// //             await this.userRepo.save(user);

// //             const { password, ...userWithoutPassword } = user;
// //             return {
// //                 message: 'User registered successfully.',
// //                 user: userWithoutPassword,
// //             };
// //         } catch (error) {
// //             if (error instanceof ConflictException) {
// //                 throw error;
// //             }
// //             throw new InternalServerErrorException('An error occurred while creating the user.');
// //         }
// //     }
// // }




// // import {
// //     ConflictException,
// //     Injectable,
// //     InternalServerErrorException,
// //     UnauthorizedException,
// // } from '@nestjs/common';
// // import { JwtService } from '@nestjs/jwt';
// // import { LoginUserDto } from './dto/login.dto';
// // import { RegisterUserDto } from './dto/register.dto';
// // import { UserRepository } from 'src/repositories/user.repository';
// // import * as bcrypt from 'bcryptjs';
// // import { getEffectiveCmsPermissions, normalizeSessionHours } from 'src/auth/utils/cms-access.util';

// // @Injectable()
// // export class AuthService {
// //     constructor(
// //         private readonly userRepo: UserRepository,
// //         private readonly jwtService: JwtService,
// //     ) { }

// //     async login(loginDto: LoginUserDto) {
// //         const { email, username, password } = loginDto;
// //         const user = await this.userRepo.findOne({
// //             where: email ? { email } : { username },
// //         });

// //         if (!user) {
// //             throw new UnauthorizedException('Invalid credentials');
// //         }

// //         // const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

// //         // if (!isPasswordValid && password !== user.password) {

// //         const isHashed = /^\$2[aby]\$/.test(user.password);
// // const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

// // if (!isPasswordValid && (isHashed || password !== user.password)) {
// //             throw new UnauthorizedException('Invalid credentials');
// //         }

// //         if (user.status && user.status !== 'Active') {
// //             throw new UnauthorizedException({
// //     statusCode: 401,
// //     error: 'Unauthorized',
// //     code: 'ACCOUNT_SUSPENDED',
// //     message: 'Your CMS access is suspended. Please contact an administrator.',
// // });
// //         }

// //         const cmsPermissions = getEffectiveCmsPermissions(user);

// //         // 🌟 FIX: Inject the role into the JWT Token payload!
// //         const payload = { 
// //             username: user.username, 
// //             sub: user.id,
// //             role: user.role || 'User', // Default to User if none exists
// //             cms_permissions: cmsPermissions,
// //         };
// //         // const token = this.jwtService.sign(payload);

// //          const sessionHours = normalizeSessionHours(user.session_timeout_hours);
// //         const token = this.jwtService.sign(payload, { expiresIn: `${sessionHours}h` });

// //         const { password: _, ...userWithoutPassword } = user;

// //         return {
// //             message: 'Login successful',
// //             user: {
// //                 ...userWithoutPassword,
// //                 cms_permissions: cmsPermissions,
// //             },
// //             accessToken: token,
// //         };
// //     }

// //     async register(registerDto: RegisterUserDto) {
// //         try {
// //             const existingUser = await this.userRepo.findOne({
// //                 where: [{ email: registerDto.email }, { username: registerDto.username }],
// //             });

// //             if (existingUser) {
// //                 throw new ConflictException('User with this email or username already exists.');
// //             }

// //             const hashedPassword = await bcrypt.hash(registerDto.password, 10);
// //             const newUser = {
// //                 ...registerDto,
// //                 password: hashedPassword,
// //                 createdAt: new Date(),
// //                 updatedAt: new Date(),
// //             };

// //             const user = this.userRepo.create(newUser);
// //             await this.userRepo.save(user);

// //             const { password, ...userWithoutPassword } = user;
// //             return {
// //                 message: 'User registered successfully.',
// //                 user: userWithoutPassword,
// //             };
// //         } catch (error) {
// //             if (error instanceof ConflictException) {
// //                 throw error;
// //             }
// //             throw new InternalServerErrorException('An error occurred while creating the user.');
// //         }
// //     }
// // }




// import {
//     ConflictException,
//     HttpException,
//     HttpStatus,
//     Injectable,
//     InternalServerErrorException,
//     UnauthorizedException,
// } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
// import { LoginUserDto } from './dto/login.dto';
// import { RegisterUserDto } from './dto/register.dto';
// import { UserRepository } from 'src/repositories/user.repository';
// import * as bcrypt from 'bcryptjs';
// import { CMS_ROLES, getEffectiveCmsPermissions, normalizeSessionHours } from 'src/auth/utils/cms-access.util';
// import { TwoFactorService } from './two-factor.service';

// // Account lock: after MAX wrong passwords / codes the account is locked for LOCK minutes.
// const MAX_FAILED_ATTEMPTS = Number(process.env.LOGIN_MAX_ATTEMPTS) || 5;
// const LOCK_MINUTES = Number(process.env.LOGIN_LOCK_MINUTES) || 15;
// // Two-step verification is REQUIRED by default for every CMS user (Admin/Editor/Writer/SEO): the first
// // login after this change sends them through Google Authenticator setup. Set CMS_2FA_REQUIRED=false in .env
// // only if you need to turn the requirement off (users who already enabled 2FA are still asked for a code).
// // valid bcrypt hash of a random string: unknown accounts cost the same time as wrong passwords
// const DUMMY_HASH = '$2b$10$nBNO1pRjkq6foSOv3HoVrOjF8uOD5nnvnV5..wz97iFMgjwHf96Ee';
// const TWO_FA_REQUIRED = String(process.env.CMS_2FA_REQUIRED ?? 'true').toLowerCase() !== 'false';

// @Injectable()
// export class AuthService {
//     constructor(
//         private readonly userRepo: UserRepository,
//         private readonly jwtService: JwtService,
//         private readonly twoFactor: TwoFactorService,
//     ) { }

//     private lockedError(until: Date) {
//         const retryAfterSeconds = Math.max(1, Math.ceil((until.getTime() - Date.now()) / 1000));
//         const minutes = Math.ceil(retryAfterSeconds / 60);
//         return new HttpException(
//             {
//                 statusCode: HttpStatus.TOO_MANY_REQUESTS,
//                 error: 'Too Many Requests',
//                 code: 'ACCOUNT_LOCKED',
//                 message: `Too many failed attempts. This account is locked for about ${minutes} minute${minutes === 1 ? '' : 's'}. Try again later or ask an administrator to unlock it.`,
//                 retryAfterSeconds,
//             },
//             HttpStatus.TOO_MANY_REQUESTS,
//         );
//     }

//     /** Counts a wrong password / wrong code and locks the account once the limit is reached. */
//     private async registerFailure(user: any): Promise<void> {
//         const attempts = (Number(user.failedLoginAttempts) || 0) + 1;
//         if (attempts >= MAX_FAILED_ATTEMPTS) {
//             const until = new Date(Date.now() + LOCK_MINUTES * 60 * 1000);
//             await this.userRepo.update(user.id, { failedLoginAttempts: 0, lockedUntil: until } as any);
//             throw this.lockedError(until);
//         }
//         await this.userRepo.update(user.id, { failedLoginAttempts: attempts } as any);
//     }

//     private async clearFailures(user: any): Promise<void> {
//         if ((Number(user.failedLoginAttempts) || 0) > 0 || user.lockedUntil) {
//             await this.userRepo.update(user.id, { failedLoginAttempts: 0, lockedUntil: null } as any);
//         }
//     }

//     private assertNotLocked(user: any) {
//         if (user.lockedUntil && new Date(user.lockedUntil).getTime() > Date.now()) {
//             throw this.lockedError(new Date(user.lockedUntil));
//         }
//     }

//     /** Builds the normal login response (token + user). Unchanged shape for the frontend. */
//     async issueSession(user: any) {
//         const cmsPermissions = getEffectiveCmsPermissions(user);
//         const payload = {
//             username: user.username,
//             sub: user.id,
//             role: user.role || 'User',
//             cms_permissions: cmsPermissions,
//         };
//         const sessionHours = normalizeSessionHours(user.session_timeout_hours);
//         const token = this.jwtService.sign(payload, { expiresIn: `${sessionHours}h` });

//         const {
//             password: _,
//             twoFactorSecret, twoFactorPendingSecret, twoFactorRecoveryCodes, twoFactorLastStep,
//             failedLoginAttempts, lockedUntil,
//             ...userWithoutSecrets
//         } = user;

//         return {
//             sessionMs: sessionHours * 60 * 60 * 1000,
//             body: {
//                 message: 'Login successful',
//                 user: {
//                     ...userWithoutSecrets,
//                     twoFactorEnabled: !!user.twoFactorEnabled,
//                     cms_permissions: cmsPermissions,
//                 },
//                 accessToken: token,
//             },
//         };
//     }

//     private isCmsRole(user: any) {
//         return CMS_ROLES.some((r) => String(r).toLowerCase() === String(user.role || '').toLowerCase());
//     }

//     async login(loginDto: LoginUserDto) {
//         const { email, username, password } = loginDto;
//         if (!email && !username) throw new UnauthorizedException('Invalid credentials');

//         const user: any = await this.twoFactor.loadSecurityUser({ email, username });

//         if (!user) {
//             // same work + same message as a wrong password, so accounts cannot be guessed
//             await bcrypt.compare(password, DUMMY_HASH).catch(() => false);
//             throw new UnauthorizedException('Invalid credentials');
//         }

//         this.assertNotLocked(user);

//         const isHashed = /^\$2[aby]\$/.test(user.password);
//         const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

//         if (!isPasswordValid && (isHashed || password !== user.password)) {
//             await this.registerFailure(user);
//             throw new UnauthorizedException('Invalid credentials');
//         }

//         if (user.status && user.status !== 'Active') {
//             throw new UnauthorizedException({
//                 statusCode: 401,
//                 error: 'Unauthorized',
//                 code: 'ACCOUNT_SUSPENDED',
//                 message: 'Your CMS access is suspended. Please contact an administrator.',
//             });
//         }

//         // Password is right. If a second step applies, stop here: no session yet.
//         // (Failure counter is NOT reset until the second step also succeeds.)
//         if (user.twoFactorEnabled) {
//             return {
//                 twoFactorRequired: true,
//                 challengeToken: this.jwtService.sign({ sub: user.id, purpose: '2fa' }, { expiresIn: '5m' }),
//                 message: 'Enter the 6-digit code from Google Authenticator.',
//             };
//         }
//         if (TWO_FA_REQUIRED && this.isCmsRole(user)) {
//             return {
//                 twoFactorSetupRequired: true,
//                 challengeToken: this.jwtService.sign({ sub: user.id, purpose: '2fa-setup' }, { expiresIn: '15m' }),
//                 message: 'Two-step verification is required. Set up Google Authenticator to continue.',
//             };
//         }

//         await this.clearFailures(user);
//         return this.issueSession(user);
//     }

//     private readChallenge(token: string, purpose: '2fa' | '2fa-setup') {
//         try {
//             const payload: any = this.jwtService.verify(token);
//             if (payload?.purpose !== purpose || !payload?.sub) throw new Error('wrong purpose');
//             return payload;
//         } catch {
//             throw new UnauthorizedException('Your sign-in step expired. Please sign in again.');
//         }
//     }

//     /** Step 2 of login: password was already accepted, now check the Google Authenticator code. */
//     async verifyTwoFactorLogin(challengeToken: string, code: string) {
//         const payload = this.readChallenge(challengeToken, '2fa');
//         const user: any = await this.twoFactor.loadSecurityUser({ id: payload.sub });
//         if (!user || !user.twoFactorEnabled) throw new UnauthorizedException('Please sign in again.');
//         if (user.status && user.status !== 'Active') {
//             throw new UnauthorizedException({
//                 statusCode: 401, error: 'Unauthorized', code: 'ACCOUNT_SUSPENDED',
//                 message: 'Your CMS access is suspended. Please contact an administrator.',
//             });
//         }
//         this.assertNotLocked(user);

//         if (!(await this.twoFactor.verifyLoginCode(user, code))) {
//             await this.registerFailure(user);
//             throw new UnauthorizedException('That code is not correct. Please try again.');
//         }
//         await this.clearFailures(user);
//         return this.issueSession(user);
//     }

//     /**
//      * Who is calling a 2FA setup endpoint? Either a normal logged-in session,
//      * or the short "2fa-setup" token handed out when 2FA is mandatory.
//      */
//     async resolveSetupUser(token: string | null): Promise<{ userId: number; viaSetupToken: boolean }> {
//         if (!token) throw new UnauthorizedException();
//         let payload: any;
//         try {
//             payload = this.jwtService.verify(token);
//         } catch {
//             throw new UnauthorizedException();
//         }
//         if (!payload?.sub) throw new UnauthorizedException();
//         if (payload.purpose === '2fa-setup') return { userId: payload.sub, viaSetupToken: true };
//         if (payload.purpose) throw new UnauthorizedException();
//         const user = await this.userRepo.findOne({ where: { id: payload.sub } });
//         if (!user || (user.status && user.status !== 'Active')) throw new UnauthorizedException();
//         return { userId: user.id, viaSetupToken: false };
//     }

//     async finishSetupLogin(userId: number) {
//         const user: any = await this.twoFactor.loadSecurityUser({ id: userId });
//         if (!user) throw new UnauthorizedException();
//         await this.clearFailures(user);
//         return this.issueSession(user);
//     }

//     async register(registerDto: RegisterUserDto) {
//         try {
//             const existingUser = await this.userRepo.findOne({
//                 where: [{ email: registerDto.email }, { username: registerDto.username }],
//             });

//             if (existingUser) {
//                 throw new ConflictException('User with this email or username already exists.');
//             }

//             const hashedPassword = await bcrypt.hash(registerDto.password, 10);
//             const newUser = {
//                 ...registerDto,
//                 password: hashedPassword,
//                 createdAt: new Date(),
//                 updatedAt: new Date(),
//             };

//             const user = this.userRepo.create(newUser);
//             await this.userRepo.save(user);

//             const { password, ...userWithoutPassword } = user;
//             return {
//                 message: 'User registered successfully.',
//                 user: userWithoutPassword,
//             };
//         } catch (error) {
//             if (error instanceof ConflictException) {
//                 throw error;
//             }
//             throw new InternalServerErrorException('An error occurred while creating the user.');
//         }
//     }
// }



// import {
//     ConflictException,
//     Injectable,
//     InternalServerErrorException,
//     UnauthorizedException,
// } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
// import { LoginUserDto } from './dto/login.dto';
// import { RegisterUserDto } from './dto/register.dto';
// import { UserRepository } from 'src/repositories/user.repository';
// import * as bcrypt from 'bcryptjs';
// import { getEffectiveCmsPermissions, normalizeSessionHours } from 'src/auth/utils/cms-access.util';

// @Injectable()
// export class AuthService {
//     constructor(
//         private readonly userRepo: UserRepository,
//         private readonly jwtService: JwtService,
//     ) { }

//     async login(loginDto: LoginUserDto) {
//         const { email, username, password } = loginDto;
//         const user = await this.userRepo.findOne({
//             where: email ? { email } : { username },
//         });

//         if (!user) {
//             throw new UnauthorizedException('Invalid credentials');
//         }

//         // const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

//         // if (!isPasswordValid && password !== user.password) {

//         const isHashed = /^\$2[aby]\$/.test(user.password);
// const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

// if (!isPasswordValid && (isHashed || password !== user.password)) {
//             throw new UnauthorizedException('Invalid credentials');
//         }

//         if (user.status && user.status !== 'Active') {
//             throw new UnauthorizedException({
//     statusCode: 401,
//     error: 'Unauthorized',
//     code: 'ACCOUNT_SUSPENDED',
//     message: 'Your CMS access is suspended. Please contact an administrator.',
// });
//         }

//         const cmsPermissions = getEffectiveCmsPermissions(user);

//         // 🌟 FIX: Inject the role into the JWT Token payload!
//         const payload = { 
//             username: user.username, 
//             sub: user.id,
//             role: user.role || 'User', // Default to User if none exists
//             cms_permissions: cmsPermissions,
//         };
//         // const token = this.jwtService.sign(payload);

//          const sessionHours = normalizeSessionHours(user.session_timeout_hours);
//         const token = this.jwtService.sign(payload, { expiresIn: `${sessionHours}h` });

//         const { password: _, ...userWithoutPassword } = user;

//         return {
//             message: 'Login successful',
//             user: {
//                 ...userWithoutPassword,
//                 cms_permissions: cmsPermissions,
//             },
//             accessToken: token,
//         };
//     }

//     async register(registerDto: RegisterUserDto) {
//         try {
//             const existingUser = await this.userRepo.findOne({
//                 where: [{ email: registerDto.email }, { username: registerDto.username }],
//             });

//             if (existingUser) {
//                 throw new ConflictException('User with this email or username already exists.');
//             }

//             const hashedPassword = await bcrypt.hash(registerDto.password, 10);
//             const newUser = {
//                 ...registerDto,
//                 password: hashedPassword,
//                 createdAt: new Date(),
//                 updatedAt: new Date(),
//             };

//             const user = this.userRepo.create(newUser);
//             await this.userRepo.save(user);

//             const { password, ...userWithoutPassword } = user;
//             return {
//                 message: 'User registered successfully.',
//                 user: userWithoutPassword,
//             };
//         } catch (error) {
//             if (error instanceof ConflictException) {
//                 throw error;
//             }
//             throw new InternalServerErrorException('An error occurred while creating the user.');
//         }
//     }
// }




// import {
//     ConflictException,
//     Injectable,
//     InternalServerErrorException,
//     UnauthorizedException,
// } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
// import { LoginUserDto } from './dto/login.dto';
// import { RegisterUserDto } from './dto/register.dto';
// import { UserRepository } from 'src/repositories/user.repository';
// import * as bcrypt from 'bcryptjs';
// import { getEffectiveCmsPermissions, normalizeSessionHours } from 'src/auth/utils/cms-access.util';

// @Injectable()
// export class AuthService {
//     constructor(
//         private readonly userRepo: UserRepository,
//         private readonly jwtService: JwtService,
//     ) { }

//     async login(loginDto: LoginUserDto) {
//         const { email, username, password } = loginDto;
//         const user = await this.userRepo.findOne({
//             where: email ? { email } : { username },
//         });

//         if (!user) {
//             throw new UnauthorizedException('Invalid credentials');
//         }

//         // const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

//         // if (!isPasswordValid && password !== user.password) {

//         const isHashed = /^\$2[aby]\$/.test(user.password);
// const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

// if (!isPasswordValid && (isHashed || password !== user.password)) {
//             throw new UnauthorizedException('Invalid credentials');
//         }

//         if (user.status && user.status !== 'Active') {
//             throw new UnauthorizedException({
//     statusCode: 401,
//     error: 'Unauthorized',
//     code: 'ACCOUNT_SUSPENDED',
//     message: 'Your CMS access is suspended. Please contact an administrator.',
// });
//         }

//         const cmsPermissions = getEffectiveCmsPermissions(user);

//         // 🌟 FIX: Inject the role into the JWT Token payload!
//         const payload = { 
//             username: user.username, 
//             sub: user.id,
//             role: user.role || 'User', // Default to User if none exists
//             cms_permissions: cmsPermissions,
//         };
//         // const token = this.jwtService.sign(payload);

//          const sessionHours = normalizeSessionHours(user.session_timeout_hours);
//         const token = this.jwtService.sign(payload, { expiresIn: `${sessionHours}h` });

//         const { password: _, ...userWithoutPassword } = user;

//         return {
//             message: 'Login successful',
//             user: {
//                 ...userWithoutPassword,
//                 cms_permissions: cmsPermissions,
//             },
//             accessToken: token,
//         };
//     }

//     async register(registerDto: RegisterUserDto) {
//         try {
//             const existingUser = await this.userRepo.findOne({
//                 where: [{ email: registerDto.email }, { username: registerDto.username }],
//             });

//             if (existingUser) {
//                 throw new ConflictException('User with this email or username already exists.');
//             }

//             const hashedPassword = await bcrypt.hash(registerDto.password, 10);
//             const newUser = {
//                 ...registerDto,
//                 password: hashedPassword,
//                 createdAt: new Date(),
//                 updatedAt: new Date(),
//             };

//             const user = this.userRepo.create(newUser);
//             await this.userRepo.save(user);

//             const { password, ...userWithoutPassword } = user;
//             return {
//                 message: 'User registered successfully.',
//                 user: userWithoutPassword,
//             };
//         } catch (error) {
//             if (error instanceof ConflictException) {
//                 throw error;
//             }
//             throw new InternalServerErrorException('An error occurred while creating the user.');
//         }
//     }
// }




import {
    ConflictException,
    HttpException,
    HttpStatus,
    Injectable,
    InternalServerErrorException,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDto } from './dto/login.dto';
import { RegisterUserDto } from './dto/register.dto';
import { UserRepository } from 'src/repositories/user.repository';
import * as bcrypt from 'bcryptjs';
import { getEffectiveCmsPermissions, normalizeSessionHours } from 'src/auth/utils/cms-access.util';
import { TwoFactorService } from './two-factor.service';

// Account lock: after MAX wrong passwords / codes the account is locked for LOCK minutes.
const MAX_FAILED_ATTEMPTS = Number(process.env.LOGIN_MAX_ATTEMPTS) || 5;
const LOCK_MINUTES = Number(process.env.LOGIN_LOCK_MINUTES) || 15;
// Two-step verification is chosen per user by an Admin (CMS > Team Management > Two-Step Login).
// user.twoFactorRequired = true  -> that user must use Google Authenticator (setup is forced at next login).
// user.twoFactorRequired = false -> normal password login, unless the user enrolled on their own profile.
// valid bcrypt hash of a random string: unknown accounts cost the same time as wrong passwords
const DUMMY_HASH = '$2b$10$nBNO1pRjkq6foSOv3HoVrOjF8uOD5nnvnV5..wz97iFMgjwHf96Ee';

@Injectable()
export class AuthService {
    constructor(
        private readonly userRepo: UserRepository,
        private readonly jwtService: JwtService,
        private readonly twoFactor: TwoFactorService,
    ) { }

    private lockedError(until: Date) {
        const retryAfterSeconds = Math.max(1, Math.ceil((until.getTime() - Date.now()) / 1000));
        const minutes = Math.ceil(retryAfterSeconds / 60);
        return new HttpException(
            {
                statusCode: HttpStatus.TOO_MANY_REQUESTS,
                error: 'Too Many Requests',
                code: 'ACCOUNT_LOCKED',
                message: `Too many failed attempts. This account is locked for about ${minutes} minute${minutes === 1 ? '' : 's'}. Try again later or ask an administrator to unlock it.`,
                retryAfterSeconds,
            },
            HttpStatus.TOO_MANY_REQUESTS,
        );
    }

    /** Counts a wrong password / wrong code and locks the account once the limit is reached. */
    private async registerFailure(user: any): Promise<void> {
        const attempts = (Number(user.failedLoginAttempts) || 0) + 1;
        if (attempts >= MAX_FAILED_ATTEMPTS) {
            const until = new Date(Date.now() + LOCK_MINUTES * 60 * 1000);
            await this.userRepo.update(user.id, { failedLoginAttempts: 0, lockedUntil: until } as any);
            throw this.lockedError(until);
        }
        await this.userRepo.update(user.id, { failedLoginAttempts: attempts } as any);
    }

    private async clearFailures(user: any): Promise<void> {
        if ((Number(user.failedLoginAttempts) || 0) > 0 || user.lockedUntil) {
            await this.userRepo.update(user.id, { failedLoginAttempts: 0, lockedUntil: null } as any);
        }
    }

    private assertNotLocked(user: any) {
        if (user.lockedUntil && new Date(user.lockedUntil).getTime() > Date.now()) {
            throw this.lockedError(new Date(user.lockedUntil));
        }
    }

    /** Builds the normal login response (token + user). Unchanged shape for the frontend. */
    async issueSession(user: any) {
        const cmsPermissions = getEffectiveCmsPermissions(user);
        const payload = {
            username: user.username,
            sub: user.id,
            role: user.role || 'User',
            cms_permissions: cmsPermissions,
        };
        const sessionHours = normalizeSessionHours(user.session_timeout_hours);
        const token = this.jwtService.sign(payload, { expiresIn: `${sessionHours}h` });

        const {
            password: _,
            twoFactorSecret, twoFactorPendingSecret, twoFactorRecoveryCodes, twoFactorLastStep,
            failedLoginAttempts, lockedUntil,
            ...userWithoutSecrets
        } = user;

        return {
            sessionMs: sessionHours * 60 * 60 * 1000,
            body: {
                message: 'Login successful',
                user: {
                    ...userWithoutSecrets,
                    twoFactorEnabled: !!user.twoFactorEnabled,
                    cms_permissions: cmsPermissions,
                },
                accessToken: token,
            },
        };
    }

    async login(loginDto: LoginUserDto) {
        const { email, username, password } = loginDto;
        if (!email && !username) throw new UnauthorizedException('Invalid credentials');

        const user: any = await this.twoFactor.loadSecurityUser({ email, username });

        if (!user) {
            // same work + same message as a wrong password, so accounts cannot be guessed
            await bcrypt.compare(password, DUMMY_HASH).catch(() => false);
            throw new UnauthorizedException('Invalid credentials');
        }

        this.assertNotLocked(user);

        const isHashed = /^\$2[aby]\$/.test(user.password);
        const isPasswordValid = await bcrypt.compare(password, user.password).catch(() => false);

        if (!isPasswordValid && (isHashed || password !== user.password)) {
            await this.registerFailure(user);
            throw new UnauthorizedException('Invalid credentials');
        }

        if (user.status && user.status !== 'Active') {
            throw new UnauthorizedException({
                statusCode: 401,
                error: 'Unauthorized',
                code: 'ACCOUNT_SUSPENDED',
                message: 'Your CMS access is suspended. Please contact an administrator.',
            });
        }

        // Password is right. If a second step applies, stop here: no session yet.
        // (Failure counter is NOT reset until the second step also succeeds.)
        if (user.twoFactorEnabled) {
            return {
                twoFactorRequired: true,
                challengeToken: this.jwtService.sign({ sub: user.id, purpose: '2fa' }, { expiresIn: '5m' }),
                message: 'Enter the 6-digit code from Google Authenticator.',
            };
        }
        if (user.twoFactorRequired) {
            return {
                twoFactorSetupRequired: true,
                challengeToken: this.jwtService.sign({ sub: user.id, purpose: '2fa-setup' }, { expiresIn: '15m' }),
                message: 'Two-step verification is required. Set up Google Authenticator to continue.',
            };
        }

        await this.clearFailures(user);
        return this.issueSession(user);
    }

    private readChallenge(token: string, purpose: '2fa' | '2fa-setup') {
        try {
            const payload: any = this.jwtService.verify(token);
            if (payload?.purpose !== purpose || !payload?.sub) throw new Error('wrong purpose');
            return payload;
        } catch {
            throw new UnauthorizedException('Your sign-in step expired. Please sign in again.');
        }
    }

    /** Step 2 of login: password was already accepted, now check the Google Authenticator code. */
    async verifyTwoFactorLogin(challengeToken: string, code: string) {
        const payload = this.readChallenge(challengeToken, '2fa');
        const user: any = await this.twoFactor.loadSecurityUser({ id: payload.sub });
        if (!user || !user.twoFactorEnabled) throw new UnauthorizedException('Please sign in again.');
        if (user.status && user.status !== 'Active') {
            throw new UnauthorizedException({
                statusCode: 401, error: 'Unauthorized', code: 'ACCOUNT_SUSPENDED',
                message: 'Your CMS access is suspended. Please contact an administrator.',
            });
        }
        this.assertNotLocked(user);

        if (!(await this.twoFactor.verifyLoginCode(user, code))) {
            await this.registerFailure(user);
            throw new UnauthorizedException('That code is not correct. Please try again.');
        }
        await this.clearFailures(user);
        return this.issueSession(user);
    }

    /**
     * Who is calling a 2FA setup endpoint? Either a normal logged-in session,
     * or the short "2fa-setup" token handed out when 2FA is mandatory.
     */
    async resolveSetupUser(token: string | null): Promise<{ userId: number; viaSetupToken: boolean }> {
        if (!token) throw new UnauthorizedException();
        let payload: any;
        try {
            payload = this.jwtService.verify(token);
        } catch {
            throw new UnauthorizedException();
        }
        if (!payload?.sub) throw new UnauthorizedException();
        if (payload.purpose === '2fa-setup') return { userId: payload.sub, viaSetupToken: true };
        if (payload.purpose) throw new UnauthorizedException();
        const user = await this.userRepo.findOne({ where: { id: payload.sub } });
        if (!user || (user.status && user.status !== 'Active')) throw new UnauthorizedException();
        return { userId: user.id, viaSetupToken: false };
    }

    async finishSetupLogin(userId: number) {
        const user: any = await this.twoFactor.loadSecurityUser({ id: userId });
        if (!user) throw new UnauthorizedException();
        await this.clearFailures(user);
        return this.issueSession(user);
    }

    async register(registerDto: RegisterUserDto) {
        try {
            const existingUser = await this.userRepo.findOne({
                where: [{ email: registerDto.email }, { username: registerDto.username }],
            });

            if (existingUser) {
                throw new ConflictException('User with this email or username already exists.');
            }

            const hashedPassword = await bcrypt.hash(registerDto.password, 10);
            const newUser = {
                ...registerDto,
                password: hashedPassword,
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            const user = this.userRepo.create(newUser);
            await this.userRepo.save(user);

            const { password, ...userWithoutPassword } = user;
            return {
                message: 'User registered successfully.',
                user: userWithoutPassword,
            };
        } catch (error) {
            if (error instanceof ConflictException) {
                throw error;
            }
            throw new InternalServerErrorException('An error occurred while creating the user.');
        }
    }
}