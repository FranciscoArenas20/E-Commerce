import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
@Injectable()
export class OwnerGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    if (!req.user?.isAdmin && req.params.id !== req.user?.sub) throw new ForbiddenException('Solo puedes gestionar tu propia cuenta');
    return true;
  }
}
