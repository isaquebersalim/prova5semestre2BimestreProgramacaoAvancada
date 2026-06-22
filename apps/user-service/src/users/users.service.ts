import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { RpcException } from '@nestjs/microservices';
import { UniqueConstraintError } from 'sequelize';
import * as bcrypt from 'bcryptjs';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './models/user.model';

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  username: string;
  createdAt: Date;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
  ) {}

  async create(dto: CreateUserDto): Promise<PublicUser> {
    const email = dto.email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(dto.password, 12);

    try {
      const user = await this.userModel.create({
        name: dto.name.trim(),
        email,
        username: dto.username.trim().toLowerCase(),
        passwordHash,
      });

      return this.toPublicUser(user);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new RpcException({
          statusCode: 409,
          error: 'USER_ALREADY_EXISTS',
          message:
            'Já existe um usuário com este e-mail ou nome de usuário.',
        });
      }

      throw error;
    }
  }

  async findAll(): Promise<PublicUser[]> {
    const users = await this.userModel.findAll({
      order: [['createdAt', 'DESC']],
    });

    return users.map((user) => this.toPublicUser(user));
  }

  async findOne(id: string): Promise<PublicUser> {
    const user = await this.userModel.findByPk(id);

    if (!user) {
      throw new RpcException({
        statusCode: 404,
        error: 'USER_NOT_FOUND',
        message: 'Usuário não encontrado.',
      });
    }

    return this.toPublicUser(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({
      where: { email: email.trim().toLowerCase() },
    });
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.userModel.findOne({
      where: { username: username.trim().toLowerCase() },
    });
  }

  private toPublicUser(user: User): PublicUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
      createdAt: user.createdAt,
    };
  }
}
