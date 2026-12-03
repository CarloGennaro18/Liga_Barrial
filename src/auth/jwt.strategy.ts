import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    // 1. Obtenemos la variable de entorno
    const secret = process.env.JWT_SECRET;
    
    // 2. Validacin Fail-Fast: Si no existe, el servidor no arranca
    if (!secret) {
      throw new Error('JWT_SECRET no está definido en las variables de entorno');
    }

    // 3. Pasamos el secreto validado a Passport
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret, // Ya sin el '|| mi_super_secreto_123'
    });
  }

  async validate(payload: any) {
    // Se inyecta en req.user
    return {
      id: payload.sub,
      email: payload.email,
      rol: payload.rol,
      arbitroId: payload.arbitroId,
    };
  }
}