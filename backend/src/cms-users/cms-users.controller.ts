// // import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, BadRequestException, UseGuards, Request } from '@nestjs/common';
// // import { CmsUsersService } from './cms-users.service';
// // import { AuthGuard } from '@nestjs/passport';
// // import { RolesGuard } from 'src/auth/guards/roles.guard';
// // import { Roles } from 'src/auth/decorators/roles.decorator'; 
// // import { Role } from 'src/auth/enums/role.enum';

// // // 🌟 Completely isolated route to avoid Next.js and NestJS routing conflicts!
// // @Controller('cms-users')
// // @UseGuards(AuthGuard('jwt'), RolesGuard)
// // @Roles(Role.Admin) // 🔒 LOCK THE ENTIRE CONTROLLER TO ADMINS ONLY
// // export class CmsUsersController {
// //     constructor(private readonly cmsUsersService: CmsUsersService) {}

// //     @Post()
// //     create(@Body() body: any) {
// //         if (!body.email || !body.password || !body.role) {
// //             throw new BadRequestException('Email, password, and role are required');
// //         }
// //         return this.cmsUsersService.create(body);
// //     }

// //     @Get()
// //     findAll() {
// //         return this.cmsUsersService.findAll();
// //     }

// //     // @Patch(':id/role')
// //     // updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: string) {
// //     //     if (!role) throw new BadRequestException('Role is required');
// //     //     return this.cmsUsersService.updateRole(id, role);
// //     // }

// //     @Patch(':id/role')
// // updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: string, @Request() req) {
// //     if (!role) throw new BadRequestException('Role is required');
// //     return this.cmsUsersService.updateRole(id, role, req.user?.userId);
// // }

// //     @Patch(':id/permissions')
// //     updatePermissions(
// //         @Param('id', ParseIntPipe) id: number,
// //         @Body('cms_permissions') cmsPermissions: any,
// //         @Body('permissions') permissions: any,
// //     ) {
// //         const resolvedPermissions = cmsPermissions || permissions;
// //         if (!resolvedPermissions) throw new BadRequestException('CMS permissions are required');
// //         return this.cmsUsersService.updateCmsPermissions(id, resolvedPermissions);
// //     }

// //     @Patch(':id/session-timeout')
// //     updateSessionTimeout(@Param('id', ParseIntPipe) id: number, @Body('hours') hours: any) {
// //         if (hours === undefined || hours === null || hours === '') throw new BadRequestException('Session hours are required');
// //         return this.cmsUsersService.updateSessionTimeout(id, Number(hours));
// //     }

// //     // @Patch(':id/status')
// //     // updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string) {
// //     //     if (!status) throw new BadRequestException('Status is required');
// //     //     return this.cmsUsersService.updateStatus(id, status);
// //     // }

// //     // @Delete(':id')
// //     // remove(@Param('id', ParseIntPipe) id: number) {
// //     //     return this.cmsUsersService.remove(id);
// //     // }

// //     @Patch(':id/status')
// // updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string, @Request() req) {
// //     if (!status) throw new BadRequestException('Status is required');
// //     return this.cmsUsersService.updateStatus(id, status, req.user?.userId);
// // }

// // @Delete(':id')
// // remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
// //     return this.cmsUsersService.remove(id, req.user?.userId);
// // }
// // }




// import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, BadRequestException, UseGuards, Request } from '@nestjs/common';
// import { CmsUsersService } from './cms-users.service';
// import { AuthGuard } from '@nestjs/passport';
// import { RolesGuard } from 'src/auth/guards/roles.guard';
// import { Roles } from 'src/auth/decorators/roles.decorator'; 
// import { Role } from 'src/auth/enums/role.enum';

// // 🌟 Completely isolated route to avoid Next.js and NestJS routing conflicts!
// @Controller('cms-users')
// @UseGuards(AuthGuard('jwt'), RolesGuard)
// @Roles(Role.Admin) // 🔒 LOCK THE ENTIRE CONTROLLER TO ADMINS ONLY
// export class CmsUsersController {
//     constructor(private readonly cmsUsersService: CmsUsersService) {}

//     @Post()
//     create(@Body() body: any) {
//         if (!body.email || !body.password || !body.role) {
//             throw new BadRequestException('Email, password, and role are required');
//         }
//         return this.cmsUsersService.create(body);
//     }

//     @Get()
//     findAll() {
//         return this.cmsUsersService.findAll();
//     }

//     // @Patch(':id/role')
//     // updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: string) {
//     //     if (!role) throw new BadRequestException('Role is required');
//     //     return this.cmsUsersService.updateRole(id, role);
//     // }

//     @Patch(':id/role')
// updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: string, @Request() req) {
//     if (!role) throw new BadRequestException('Role is required');
//     return this.cmsUsersService.updateRole(id, role, req.user?.userId);
// }

//     @Patch(':id/permissions')
//     updatePermissions(
//         @Param('id', ParseIntPipe) id: number,
//         @Body('cms_permissions') cmsPermissions: any,
//         @Body('permissions') permissions: any,
//     ) {
//         const resolvedPermissions = cmsPermissions || permissions;
//         if (!resolvedPermissions) throw new BadRequestException('CMS permissions are required');
//         return this.cmsUsersService.updateCmsPermissions(id, resolvedPermissions);
//     }

//     @Patch(':id/session-timeout')
//     updateSessionTimeout(@Param('id', ParseIntPipe) id: number, @Body('hours') hours: any) {
//         if (hours === undefined || hours === null || hours === '') throw new BadRequestException('Session hours are required');
//         return this.cmsUsersService.updateSessionTimeout(id, Number(hours));
//     }

//     // @Patch(':id/status')
//     // updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string) {
//     //     if (!status) throw new BadRequestException('Status is required');
//     //     return this.cmsUsersService.updateStatus(id, status);
//     // }

//     // @Delete(':id')
//     // remove(@Param('id', ParseIntPipe) id: number) {
//     //     return this.cmsUsersService.remove(id);
//     // }

//     @Patch(':id/2fa-reset')
//     resetTwoFactor(@Param('id', ParseIntPipe) id: number) {
//         return this.cmsUsersService.resetTwoFactor(id);
//     }

//     @Patch(':id/unlock')
//     unlockAccount(@Param('id', ParseIntPipe) id: number) {
//         return this.cmsUsersService.unlockAccount(id);
//     }

//     @Patch(':id/status')
// updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string, @Request() req) {
//     if (!status) throw new BadRequestException('Status is required');
//     return this.cmsUsersService.updateStatus(id, status, req.user?.userId);
// }

// @Delete(':id')
// remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
//     return this.cmsUsersService.remove(id, req.user?.userId);
// }
// }




// import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, BadRequestException, UseGuards, Request } from '@nestjs/common';
// import { CmsUsersService } from './cms-users.service';
// import { AuthGuard } from '@nestjs/passport';
// import { RolesGuard } from 'src/auth/guards/roles.guard';
// import { Roles } from 'src/auth/decorators/roles.decorator'; 
// import { Role } from 'src/auth/enums/role.enum';

// // 🌟 Completely isolated route to avoid Next.js and NestJS routing conflicts!
// @Controller('cms-users')
// @UseGuards(AuthGuard('jwt'), RolesGuard)
// @Roles(Role.Admin) // 🔒 LOCK THE ENTIRE CONTROLLER TO ADMINS ONLY
// export class CmsUsersController {
//     constructor(private readonly cmsUsersService: CmsUsersService) {}

//     @Post()
//     create(@Body() body: any) {
//         if (!body.email || !body.password || !body.role) {
//             throw new BadRequestException('Email, password, and role are required');
//         }
//         return this.cmsUsersService.create(body);
//     }

//     @Get()
//     findAll() {
//         return this.cmsUsersService.findAll();
//     }

//     // @Patch(':id/role')
//     // updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: string) {
//     //     if (!role) throw new BadRequestException('Role is required');
//     //     return this.cmsUsersService.updateRole(id, role);
//     // }

//     @Patch(':id/role')
// updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: string, @Request() req) {
//     if (!role) throw new BadRequestException('Role is required');
//     return this.cmsUsersService.updateRole(id, role, req.user?.userId);
// }

//     @Patch(':id/permissions')
//     updatePermissions(
//         @Param('id', ParseIntPipe) id: number,
//         @Body('cms_permissions') cmsPermissions: any,
//         @Body('permissions') permissions: any,
//     ) {
//         const resolvedPermissions = cmsPermissions || permissions;
//         if (!resolvedPermissions) throw new BadRequestException('CMS permissions are required');
//         return this.cmsUsersService.updateCmsPermissions(id, resolvedPermissions);
//     }

//     @Patch(':id/session-timeout')
//     updateSessionTimeout(@Param('id', ParseIntPipe) id: number, @Body('hours') hours: any) {
//         if (hours === undefined || hours === null || hours === '') throw new BadRequestException('Session hours are required');
//         return this.cmsUsersService.updateSessionTimeout(id, Number(hours));
//     }

//     // @Patch(':id/status')
//     // updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string) {
//     //     if (!status) throw new BadRequestException('Status is required');
//     //     return this.cmsUsersService.updateStatus(id, status);
//     // }

//     // @Delete(':id')
//     // remove(@Param('id', ParseIntPipe) id: number) {
//     //     return this.cmsUsersService.remove(id);
//     // }

//     @Patch(':id/status')
// updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string, @Request() req) {
//     if (!status) throw new BadRequestException('Status is required');
//     return this.cmsUsersService.updateStatus(id, status, req.user?.userId);
// }

// @Delete(':id')
// remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
//     return this.cmsUsersService.remove(id, req.user?.userId);
// }
// }




import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, BadRequestException, UseGuards, Request } from '@nestjs/common';
import { CmsUsersService } from './cms-users.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator'; 
import { Role } from 'src/auth/enums/role.enum';

// 🌟 Completely isolated route to avoid Next.js and NestJS routing conflicts!
@Controller('cms-users')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(Role.Admin) // 🔒 LOCK THE ENTIRE CONTROLLER TO ADMINS ONLY
export class CmsUsersController {
    constructor(private readonly cmsUsersService: CmsUsersService) {}

    @Post()
    create(@Body() body: any) {
        if (!body.email || !body.password || !body.role) {
            throw new BadRequestException('Email, password, and role are required');
        }
        return this.cmsUsersService.create(body);
    }

    @Get()
    findAll() {
        return this.cmsUsersService.findAll();
    }

    // @Patch(':id/role')
    // updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: string) {
    //     if (!role) throw new BadRequestException('Role is required');
    //     return this.cmsUsersService.updateRole(id, role);
    // }

    @Patch(':id/role')
updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: string, @Request() req) {
    if (!role) throw new BadRequestException('Role is required');
    return this.cmsUsersService.updateRole(id, role, req.user?.userId);
}

    @Patch(':id/permissions')
    updatePermissions(
        @Param('id', ParseIntPipe) id: number,
        @Body('cms_permissions') cmsPermissions: any,
        @Body('permissions') permissions: any,
    ) {
        const resolvedPermissions = cmsPermissions || permissions;
        if (!resolvedPermissions) throw new BadRequestException('CMS permissions are required');
        return this.cmsUsersService.updateCmsPermissions(id, resolvedPermissions);
    }

    @Patch(':id/session-timeout')
    updateSessionTimeout(@Param('id', ParseIntPipe) id: number, @Body('hours') hours: any) {
        if (hours === undefined || hours === null || hours === '') throw new BadRequestException('Session hours are required');
        return this.cmsUsersService.updateSessionTimeout(id, Number(hours));
    }

    // @Patch(':id/status')
    // updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string) {
    //     if (!status) throw new BadRequestException('Status is required');
    //     return this.cmsUsersService.updateStatus(id, status);
    // }

    // @Delete(':id')
    // remove(@Param('id', ParseIntPipe) id: number) {
    //     return this.cmsUsersService.remove(id);
    // }

    @Patch(':id/2fa-required')
    updateTwoFactorRequired(@Param('id', ParseIntPipe) id: number, @Body('required') required: any) {
        if (typeof required !== 'boolean') throw new BadRequestException('"required" must be true or false');
        return this.cmsUsersService.updateTwoFactorRequired(id, required);
    }

    @Patch(':id/2fa-reset')
    resetTwoFactor(@Param('id', ParseIntPipe) id: number) {
        return this.cmsUsersService.resetTwoFactor(id);
    }

    @Patch(':id/unlock')
    unlockAccount(@Param('id', ParseIntPipe) id: number) {
        return this.cmsUsersService.unlockAccount(id);
    }

    @Patch(':id/status')
updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string, @Request() req) {
    if (!status) throw new BadRequestException('Status is required');
    return this.cmsUsersService.updateStatus(id, status, req.user?.userId);
}

@Delete(':id')
remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.cmsUsersService.remove(id, req.user?.userId);
}
}
