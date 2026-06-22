import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { throwHttpFromRpc } from '../common/rpc-error';
import {
  USER_SERVICE,
} from '../microservices/microservices.module';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @Inject(USER_SERVICE)
    private readonly userClient: ClientProxy,
  ) {}

  async create(dto: CreateUserDto) {
    try {
      return await firstValueFrom(
        this.userClient.send({ cmd: 'create_user' }, dto),
      );
    } catch (error) {
      throwHttpFromRpc(error as object);
    }
  }

  async findAll() {
    try {
      return await firstValueFrom(
        this.userClient.send({ cmd: 'find_all_users' }, {}),
      );
    } catch (error) {
      throwHttpFromRpc(error as object);
    }
  }

  async findOne(id: string) {
    try {
      return await firstValueFrom(
        this.userClient.send({ cmd: 'find_user_by_id' }, id),
      );
    } catch (error) {
      throwHttpFromRpc(error as object);
    }
  }
}

