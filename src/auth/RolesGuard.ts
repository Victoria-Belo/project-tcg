import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './decorator/roles';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Lê quais cargos a rota exige (ex: ['ADMIN'])
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // 2. Se a rota não tiver etiqueta @Roles(), qualquer usuário logado pode passar
    if (!requiredRoles) {
      return true;
    }

    // 3. Pega o usuário que o AuthGuard já validou anteriormente
    const { user } = context.switchToHttp().getRequest();

    // 4. Verifica se o cargo do usuário está na lista permitida
    const hasRole = requiredRoles.includes(user?.role);

    if (!hasRole) {
      throw new ForbiddenException('Você não tem permissão para acessar este recurso.');
    }

    return true;
  }
}
