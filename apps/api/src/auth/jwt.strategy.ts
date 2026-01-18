import { ExtractJwt, Strategy } from 'passport-jwt'
import { PassportStrategy } from '@nestjs/passport'
import { Injectable } from '@nestjs/common'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'SUPER_SECRET_KEY', // TODO: Use env variable
    })
  }

  async validate(payload: any) {
    // payload là thông tin đã giải mã từ token
    // Giá trị trả về ở đây sẽ được gán vào request.user
    return { userId: payload.sub, email: payload.email, role: payload.role }
  }
}
