import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  username: string;
}

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async validateCredentials(
    dto: LoginDto,
  ): Promise<AuthenticatedUser> {
    const user = await this.usersService.findByUsername(dto.username);

    if (!user) {
      throw this.invalidCredentials();
    }

    const validPassword = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!validPassword) {
      throw this.invalidCredentials();
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
    };
  }

  private invalidCredentials() {
    return new RpcException({
      statusCode: 401,
      error: 'INVALID_CREDENTIALS',
      message: 'Usuário ou senha inválidos.',
    });
  }
}
