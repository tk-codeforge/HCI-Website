import { Injectable, CanActivate, ExecutionContext, ForbiddenException, NestInterceptor, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { checkRoleAccess } from '../utils/cms-access.util';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '../enums/role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiredRoles) {
      return true; // If no roles are specified, allow access
    }
    
    const { user } = context.switchToHttp().getRequest();
    
    if (!user || !user.role) {
      throw new ForbiddenException('User role not found');
    }

    const hasRole = requiredRoles.some((role) => user.role === role);
    
    if (!hasRole) {
      throw new ForbiddenException(`Access denied. Requires one of the following roles: ${requiredRoles.join(', ')}`);
    }

    return true;
  }
}


@Injectable()
export class RoleAccessInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (context.getType() !== 'http') return next.handle();
    const req = context.switchToHttp().getRequest();
    const role = req?.user?.role;
    if (role) {
      const result = checkRoleAccess(role, req.method, req.originalUrl || req.url);
      if (!result.allowed) throw new ForbiddenException(result.message);
    }
    return next.handle();
  }
}