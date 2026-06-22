import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from './users.service';

@Injectable()
export class UserSeeder implements OnApplicationBootstrap {
  private readonly logger = new Logger(UserSeeder.name);

  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    const email = this.configService.get<string>(
      'SEED_USER_EMAIL',
      'teste@teste.com',
    );

    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) {
      return;
    }

    await this.usersService.create({
      name: this.configService.get<string>(
        'SEED_USER_NAME',
        'Usuário de Teste',
      ),
      email,
      password: this.configService.get<string>(
        'SEED_USER_PASSWORD',
        '12345678',
      ),
    });

    this.logger.log(`Usuário de teste criado: ${email}`);
  }
}

