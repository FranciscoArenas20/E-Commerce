
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';

function validateRequest(request: Request){

    const auth = request.headers['authorization']

    if(!auth) return false
    
    const pass = auth.split(' ')[1]
    const [email, password] = pass.split(':')
    if(!email || !password) return false

    return true
}

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    return validateRequest(request);
  }
}
