import { DataSource } from 'typeorm';
import { User } from '../../users/Repository/users.entity';

import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { enviroment } from 'src/config/enviroment';



@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService, private readonly db: DataSource){}
  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const auth = request.headers.authorization

    if(!auth) throw new UnauthorizedException

    const [type, token] = auth.split(" ")
    if(!token || type !== "Bearer") throw new UnauthorizedException

    try {
      const payload = this.jwtService.verify(token, {secret: enviroment.JWT_SECRET})
      if (!payload.sub) throw new UnauthorizedException();
      const user = await this.db.getRepository(User).findOneBy({id:payload.sub});
      if (!user) throw new UnauthorizedException();
      payload.isAdmin = user.isAdmin;
      payload.role = user.isAdmin ? 'Admin' : 'User'
      request.user = payload
      return true
    } catch (error: any) {
      if(error.name === "TokenExpiredError") throw new UnauthorizedException("Se ha expirado el tiempo del token")
        else throw new UnauthorizedException("Fallo la verificacion del token")
      
    }
  }
}
