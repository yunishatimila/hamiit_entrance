import { CanActivate, ExecutionContext, Injectable, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

const ALLOWED_ADMIN_EMAIL = 'admin@hamiit.com';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{
      user?: { role?: Role; email?: string };
    }>();

    if (!request.user?.role || !requiredRoles.includes(request.user.role)) {
      return false;
    }

    if (requiredRoles.includes(Role.ADMIN)) {
      return request.user.email?.toLowerCase() === ALLOWED_ADMIN_EMAIL;
    }

    return true;
  }
}
