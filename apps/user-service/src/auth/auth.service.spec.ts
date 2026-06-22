import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const usersService = {
    findByUsername: jest.fn(),
  } as unknown as UsersService;
  const service = new AuthService(usersService);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('retorna o usuário quando as credenciais são válidas', async () => {
    const passwordHash = await bcrypt.hash('host', 4);
    (usersService.findByUsername as jest.Mock).mockResolvedValue({
      id: 'user-id',
      name: 'Host',
      email: 'host@host.com',
      username: 'host',
      passwordHash,
    });

    await expect(
      service.validateCredentials({
        username: 'host',
        password: 'host',
      }),
    ).resolves.toEqual({
      id: 'user-id',
      name: 'Host',
      email: 'host@host.com',
      username: 'host',
    });
  });

  it('rejeita uma senha inválida', async () => {
    const passwordHash = await bcrypt.hash('host', 4);
    (usersService.findByUsername as jest.Mock).mockResolvedValue({
      passwordHash,
    });

    await expect(
      service.validateCredentials({
        username: 'host',
        password: 'senha-errada',
      }),
    ).rejects.toBeInstanceOf(RpcException);
  });
});
