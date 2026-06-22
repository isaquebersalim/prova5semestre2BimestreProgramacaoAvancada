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
    const username = this.configService.get<string>(
      'SEED_USERNAME',
      'host',
    );

    const existingUser =
      await this.usersService.findByUsername(username);
    if (existingUser) {
      return;
    }

    await this.usersService.create({
      name: this.configService.get<string>(
        'SEED_USER_NAME',
        'Host',
      ),
      username,
      email: this.configService.get<string>(
        'SEED_USER_EMAIL',
        'host@host.com',
      ),
      password: this.configService.get<string>(
        'SEED_USER_PASSWORD',
        'host',
      ),
    });

    this.logger.log(`Usuário de teste criado: ${username}`);
  }
}
