import { Module } from '@nestjs/common';
import { MicroservicesModule } from '../microservices/microservices.module';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [MicroservicesModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}

