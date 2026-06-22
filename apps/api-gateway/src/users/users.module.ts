import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { MicroservicesModule } from '../microservices/microservices.module';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [MicroservicesModule, AuthModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
