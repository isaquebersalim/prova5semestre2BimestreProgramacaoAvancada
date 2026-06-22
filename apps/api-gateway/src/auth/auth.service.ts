import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { throwHttpFromRpc } from '../common/rpc-error';
import {
  USER_SERVICE,
} from '../microservices/microservices.module';
import { LoginDto } from './dto/login.dto';

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  username: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: string;
  user: AuthenticatedUser;
}

@Injectable()
export class AuthService {
  constructor(
    @Inject(USER_SERVICE)
    private readonly userClient: ClientProxy,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(dto: LoginDto): Promise<LoginResponse> {
    let user: AuthenticatedUser;

    try {
      user = await firstValueFrom(
        this.userClient.send<AuthenticatedUser>(
          { cmd: 'login' },
          dto,
        ),
      );
    } catch (error) {
      throwHttpFromRpc(error as object);
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
    });

    return {
      accessToken,
      tokenType: 'Bearer',
      expiresIn: this.configService.get<string>(
        'JWT_EXPIRES_IN',
        '1h',
      ),
      user,
    };
  }
}
