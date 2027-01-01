import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import type { AuthUser, JwtPayload } from './auth-user.js';
import { plainToClass } from 'class-transformer';

// Runs before the route handler. Lets the request through only if it carries
// a valid token:  Authorization: Bearer <token>
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<Request & { user?: AuthUser }>();
    // TODO B3:
    //  - read the Authorization header; it must be "Bearer <token>", otherwise 401
    //  - this.jwt.verifyAsync<JwtPayload>(token) checks the signature and expiry; if it throws, 401
    //  - put { id: payload.sub, email: payload.email, role: payload.role } on request.user
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')){
      throw new UnauthorizedException('Missing or invalid authorization header');
    }
    const token = authHeader.slice(7);
    if (!token){
      throw new UnauthorizedException('Missing bearer token');
    }
    try {
      const payload = await this.jwt.verifyAsync<JwtPayload>(token);
      request.user = {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
      };
      return true;
    }catch{
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
