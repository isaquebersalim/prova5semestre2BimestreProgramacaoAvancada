import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const usersService = {
    findByEmail: jest.fn(),
  } as unknown as UsersService;
  const service = new AuthService(usersService);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('retorna o usuário quando as credenciais são válidas', async () => {
    const passwordHash = await bcrypt.hash('12345678', 4);
    (usersService.findByEmail as jest.Mock).mockResolvedValue({
      id: 'user-id',
      name: 'Usuário de Teste',
      email: 'teste@teste.com',
      passwordHash,
    });

    await expect(
      service.validateCredentials({
        email: 'teste@teste.com',
        password: '12345678',
      }),
    ).resolves.toEqual({
      id: 'user-id',
      name: 'Usuário de Teste',
      email: 'teste@teste.com',
    });
  });

  it('rejeita uma senha inválida', async () => {
    const passwordHash = await bcrypt.hash('12345678', 4);
    (usersService.findByEmail as jest.Mock).mockResolvedValue({
      passwordHash,
    });

    await expect(
      service.validateCredentials({
        email: 'teste@teste.com',
        password: 'senha-errada',
      }),
    ).rejects.toBeInstanceOf(RpcException);
  });
});
