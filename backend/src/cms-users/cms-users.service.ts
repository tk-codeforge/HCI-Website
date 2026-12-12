// import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import * as bcrypt from 'bcryptjs'; 
// import { User } from 'src/entities/user.entity';
// import { Role } from 'src/auth/enums/role.enum';
// import {
//     CmsPermissions,
//     getDefaultCmsPermissions,
//     getEffectiveCmsPermissions,
//     normalizeCmsPermissions,
//     normalizeCmsRole,
//     normalizeSessionHours,
//     SESSION_HOURS,
//     CMS_ROLES,
// } from 'src/auth/utils/cms-access.util';

// @Injectable()
// export class CmsUsersService {

//     static readonly SESSION_HOURS = SESSION_HOURS;
//     constructor(
//         @InjectRepository(User)
//         private readonly cmsUserRepo: Repository<User>,
//     ) {}

//     // private serializeCmsUser(user: User): User {
//     //     return {
//     //         ...user,
//     //         cms_permissions: getEffectiveCmsPermissions(user),
//     //     } as User;
//     // }

//     private async ensureNotLastActiveAdmin(user: User) {
//     const isActiveAdmin = user.role === Role.Admin && (user.status || 'Active') === 'Active';
//     if (!isActiveAdmin) return;
//     const activeAdmins = await this.cmsUserRepo.count({ where: { role: Role.Admin, status: 'Active' } });
//     if (activeAdmins <= 1) {
//         throw new BadRequestException('At least one active Admin is required.');
//     }
// }

//     private serializeCmsUser(user: User): User {
//     const { password, ...safeUser } = user as any; // never send the hash to the browser
//     return {
//         ...safeUser,
//         cms_permissions: getEffectiveCmsPermissions(user),
//     } as User;
// }

//     async create(userData: any): Promise<User> {
//         // Check if email OR username already exists
//         const existing = await this.cmsUserRepo.findOne({
//             where: [{ email: userData.email }, { username: userData.username || userData.email }]
//         });
        
//         if (existing) {
//             throw new BadRequestException('An internal user with this email or username already exists.');
//         }

//         const hashedPassword = await bcrypt.hash(userData.password, 10);
//         // const normalizedRole = userData.role === Role.Admin ? Role.Admin : Role.Editor;

//         const normalizedRole = normalizeCmsRole(userData.role);

//         // 🌟 THE FIX: Explicitly mapping the NOT NULL database columns
//         const newUser = this.cmsUserRepo.create({
//             ...userData,
//             role: normalizedRole,
//             username: userData.username || userData.email, // Fallback to email if empty
//             phoneNumber: userData.phoneNumber || '0000000000', 
//             gender: userData.gender || 'Not Specified',
//             dateOfBirth: userData.dateOfBirth || new Date(), 
//             isVerified: true,
//             status: 'Active',
//             session_timeout_hours: normalizeSessionHours(userData.session_timeout_hours),
//             password: hashedPassword,
//             cms_permissions: normalizeCmsPermissions(userData.cms_permissions, normalizedRole),
//         } as Partial<User>);

//         const savedUser = await this.cmsUserRepo.save(newUser as any);
//         return this.serializeCmsUser(savedUser as User);
//     }

//     async findAll(): Promise<User[]> {
//         const users = await this.cmsUserRepo.find({ 
//             // where: [ { role: 'Admin' }, { role: 'Editor' } ],
//             where: CMS_ROLES.map((role) => ({ role })),
//             order: { createdAt: 'DESC' } 
//         });

//         return users.map((user) => this.serializeCmsUser(user));
//     }

//     // async updateRole(id: number, role: string): Promise<User> {
//     //     const user = await this.cmsUserRepo.findOneBy({ id });
//     //     if (!user) throw new NotFoundException('User not found');
        
//     //     // const normalizedRole = role === Role.Admin ? Role.Admin : Role.Editor;
//     //     // user.role = normalizedRole;

//     //     const normalizedRole = normalizeCmsRole(role);
//     //     user.role = normalizedRole;
//     //     user.cms_permissions = getDefaultCmsPermissions(normalizedRole);

//     //     const savedUser = await this.cmsUserRepo.save(user as any);
//     //     return this.serializeCmsUser(savedUser as User);
//     // }

//     async updateRole(id: number, role: string, actorId?: number): Promise<User> {
//     if (id === actorId) throw new BadRequestException('You cannot change your own role.');
//     const user = await this.cmsUserRepo.findOneBy({ id });
//     if (!user) throw new NotFoundException('User not found');

//     const normalizedRole = normalizeCmsRole(role);
//     if (normalizedRole !== Role.Admin) await this.ensureNotLastActiveAdmin(user);

//     user.role = normalizedRole;
//     user.cms_permissions = getDefaultCmsPermissions(normalizedRole);

//     const savedUser = await this.cmsUserRepo.save(user as any);
//     return this.serializeCmsUser(savedUser as User);
// }

//     async updateCmsPermissions(id: number, cmsPermissions: Partial<CmsPermissions>): Promise<User> {
//         const user = await this.cmsUserRepo.findOneBy({ id });
//         if (!user) throw new NotFoundException('User not found');

//         user.cms_permissions = normalizeCmsPermissions(cmsPermissions, user.role);
//         const savedUser = await this.cmsUserRepo.save(user as any);
//         return this.serializeCmsUser(savedUser as User);
//     }

//     async updateSessionTimeout(id: number, hours: number): Promise<User> {
//         const parsed = Number(hours);
//         if (!SESSION_HOURS.includes(parsed)) {
//             throw new BadRequestException(`Session time must be one of: ${SESSION_HOURS.join(', ')} hours.`);
//         }
//         const user = await this.cmsUserRepo.findOneBy({ id });
//         if (!user) throw new NotFoundException('User not found');

//         user.session_timeout_hours = parsed;
//         const savedUser = await this.cmsUserRepo.save(user as any);
//         return this.serializeCmsUser(savedUser as User);
//     }

//     // async updateStatus(id: number, status: string): Promise<User> {
//     //     const user = await this.cmsUserRepo.findOneBy({ id });
//     //     if (!user) throw new NotFoundException('User not found');
        
//     //     user.status = status;
//     //     const savedUser = await this.cmsUserRepo.save(user as any);
//     //     return this.serializeCmsUser(savedUser as User);
//     // }

//     // async remove(id: number): Promise<void> {
//     //     const user = await this.cmsUserRepo.findOneBy({ id });
//     //     if (!user) throw new NotFoundException('User not found');
        
//     //     await this.cmsUserRepo.remove(user);
//     // }


//     async updateStatus(id: number, status: string, actorId?: number): Promise<User> {
//     if (!['Active', 'Suspended'].includes(status)) {
//         throw new BadRequestException("Status must be 'Active' or 'Suspended'.");
//     }
//     if (id === actorId) throw new BadRequestException('You cannot change your own access.');
//     const user = await this.cmsUserRepo.findOneBy({ id });
//     if (!user) throw new NotFoundException('User not found');

//     if (status === 'Suspended') await this.ensureNotLastActiveAdmin(user);

//     user.status = status;
//     const savedUser = await this.cmsUserRepo.save(user as any);
//     return this.serializeCmsUser(savedUser as User);
// }

// async remove(id: number, actorId?: number): Promise<void> {
//     if (id === actorId) throw new BadRequestException('You cannot delete your own account.');
//     const user = await this.cmsUserRepo.findOneBy({ id });
//     if (!user) throw new NotFoundException('User not found');

//     await this.ensureNotLastActiveAdmin(user);
//     await this.cmsUserRepo.remove(user);
// }
// }




import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs'; 
import { User } from 'src/entities/user.entity';
import { Role } from 'src/auth/enums/role.enum';
import {
    CmsPermissions,
    getDefaultCmsPermissions,
    getEffectiveCmsPermissions,
    normalizeCmsPermissions,
    normalizeCmsRole,
    normalizeSessionHours,
    SESSION_HOURS,
    CMS_ROLES,
} from 'src/auth/utils/cms-access.util';

@Injectable()
export class CmsUsersService {

    static readonly SESSION_HOURS = SESSION_HOURS;
    constructor(
        @InjectRepository(User)
        private readonly cmsUserRepo: Repository<User>,
    ) {}

    // private serializeCmsUser(user: User): User {
    //     return {
    //         ...user,
    //         cms_permissions: getEffectiveCmsPermissions(user),
    //     } as User;
    // }

    private async ensureNotLastActiveAdmin(user: User) {
    const isActiveAdmin = user.role === Role.Admin && (user.status || 'Active') === 'Active';
    if (!isActiveAdmin) return;
    const activeAdmins = await this.cmsUserRepo.count({ where: { role: Role.Admin, status: 'Active' } });
    if (activeAdmins <= 1) {
        throw new BadRequestException('At least one active Admin is required.');
    }
}

    private serializeCmsUser(user: User): User {
    const { password, twoFactorSecret, twoFactorPendingSecret, twoFactorRecoveryCodes, twoFactorLastStep, failedLoginAttempts, lockedUntil, ...safeUser } = user as any; // never send the hash / 2FA secrets to the browser
    return {
        ...safeUser,
        cms_permissions: getEffectiveCmsPermissions(user),
    } as User;
}

    async create(userData: any): Promise<User> {
        // Check if email OR username already exists
        const existing = await this.cmsUserRepo.findOne({
            where: [{ email: userData.email }, { username: userData.username || userData.email }]
        });
        
        if (existing) {
            throw new BadRequestException('An internal user with this email or username already exists.');
        }

        const hashedPassword = await bcrypt.hash(userData.password, 10);
        // const normalizedRole = userData.role === Role.Admin ? Role.Admin : Role.Editor;

        const normalizedRole = normalizeCmsRole(userData.role);

        // 🌟 THE FIX: Explicitly mapping the NOT NULL database columns
        const newUser = this.cmsUserRepo.create({
            ...userData,
            role: normalizedRole,
            username: userData.username || userData.email, // Fallback to email if empty
            phoneNumber: userData.phoneNumber || '0000000000', 
            gender: userData.gender || 'Not Specified',
            dateOfBirth: userData.dateOfBirth || new Date(), 
            isVerified: true,
            status: 'Active',
            session_timeout_hours: normalizeSessionHours(userData.session_timeout_hours),
            password: hashedPassword,
            cms_permissions: normalizeCmsPermissions(userData.cms_permissions, normalizedRole),
        } as Partial<User>);

        const savedUser = await this.cmsUserRepo.save(newUser as any);
        return this.serializeCmsUser(savedUser as User);
    }

    async findAll(): Promise<User[]> {
        const users = await this.cmsUserRepo.find({ 
            // where: [ { role: 'Admin' }, { role: 'Editor' } ],
            where: CMS_ROLES.map((role) => ({ role })),
            order: { createdAt: 'DESC' } 
        });

        return users.map((user) => this.serializeCmsUser(user));
    }

    // async updateRole(id: number, role: string): Promise<User> {
    //     const user = await this.cmsUserRepo.findOneBy({ id });
    //     if (!user) throw new NotFoundException('User not found');
        
    //     // const normalizedRole = role === Role.Admin ? Role.Admin : Role.Editor;
    //     // user.role = normalizedRole;

    //     const normalizedRole = normalizeCmsRole(role);
    //     user.role = normalizedRole;
    //     user.cms_permissions = getDefaultCmsPermissions(normalizedRole);

    //     const savedUser = await this.cmsUserRepo.save(user as any);
    //     return this.serializeCmsUser(savedUser as User);
    // }

    async updateRole(id: number, role: string, actorId?: number): Promise<User> {
    if (id === actorId) throw new BadRequestException('You cannot change your own role.');
    const user = await this.cmsUserRepo.findOneBy({ id });
    if (!user) throw new NotFoundException('User not found');

    const normalizedRole = normalizeCmsRole(role);
    if (normalizedRole !== Role.Admin) await this.ensureNotLastActiveAdmin(user);

    user.role = normalizedRole;
    user.cms_permissions = getDefaultCmsPermissions(normalizedRole);

    const savedUser = await this.cmsUserRepo.save(user as any);
    return this.serializeCmsUser(savedUser as User);
}

    async updateCmsPermissions(id: number, cmsPermissions: Partial<CmsPermissions>): Promise<User> {
        const user = await this.cmsUserRepo.findOneBy({ id });
        if (!user) throw new NotFoundException('User not found');

        user.cms_permissions = normalizeCmsPermissions(cmsPermissions, user.role);
        const savedUser = await this.cmsUserRepo.save(user as any);
        return this.serializeCmsUser(savedUser as User);
    }

    async updateSessionTimeout(id: number, hours: number): Promise<User> {
        const parsed = Number(hours);
        if (!SESSION_HOURS.includes(parsed)) {
            throw new BadRequestException(`Session time must be one of: ${SESSION_HOURS.join(', ')} hours.`);
        }
        const user = await this.cmsUserRepo.findOneBy({ id });
        if (!user) throw new NotFoundException('User not found');

        user.session_timeout_hours = parsed;
        const savedUser = await this.cmsUserRepo.save(user as any);
        return this.serializeCmsUser(savedUser as User);
    }

    // async updateStatus(id: number, status: string): Promise<User> {
    //     const user = await this.cmsUserRepo.findOneBy({ id });
    //     if (!user) throw new NotFoundException('User not found');
        
    //     user.status = status;
    //     const savedUser = await this.cmsUserRepo.save(user as any);
    //     return this.serializeCmsUser(savedUser as User);
    // }

    // async remove(id: number): Promise<void> {
    //     const user = await this.cmsUserRepo.findOneBy({ id });
    //     if (!user) throw new NotFoundException('User not found');
        
    //     await this.cmsUserRepo.remove(user);
    // }


    async updateStatus(id: number, status: string, actorId?: number): Promise<User> {
    if (!['Active', 'Suspended'].includes(status)) {
        throw new BadRequestException("Status must be 'Active' or 'Suspended'.");
    }
    if (id === actorId) throw new BadRequestException('You cannot change your own access.');
    const user = await this.cmsUserRepo.findOneBy({ id });
    if (!user) throw new NotFoundException('User not found');

    if (status === 'Suspended') await this.ensureNotLastActiveAdmin(user);

    user.status = status;
    const savedUser = await this.cmsUserRepo.save(user as any);
    return this.serializeCmsUser(savedUser as User);
}

async remove(id: number, actorId?: number): Promise<void> {
    if (id === actorId) throw new BadRequestException('You cannot delete your own account.');
    const user = await this.cmsUserRepo.findOneBy({ id });
    if (!user) throw new NotFoundException('User not found');

    await this.ensureNotLastActiveAdmin(user);
    await this.cmsUserRepo.remove(user);
}

    // Admin: lost phone / locked out. Clears Google Authenticator and any login lock.
    async resetTwoFactor(id: number): Promise<{ message: string }> {
        const user = await this.cmsUserRepo.findOneBy({ id });
        if (!user) throw new NotFoundException('User not found');
        await this.cmsUserRepo.update(id, {
            twoFactorEnabled: false,
            twoFactorSecret: null,
            twoFactorPendingSecret: null,
            twoFactorRecoveryCodes: null,
            twoFactorLastStep: null,
            failedLoginAttempts: 0,
            lockedUntil: null,
        } as any);
        return { message: 'Two-step verification reset. The user can set it up again at next login.' };
    }

    async unlockAccount(id: number): Promise<{ message: string }> {
        const user = await this.cmsUserRepo.findOneBy({ id });
        if (!user) throw new NotFoundException('User not found');
        await this.cmsUserRepo.update(id, { failedLoginAttempts: 0, lockedUntil: null } as any);
        return { message: 'Account unlocked.' };
    }
}
