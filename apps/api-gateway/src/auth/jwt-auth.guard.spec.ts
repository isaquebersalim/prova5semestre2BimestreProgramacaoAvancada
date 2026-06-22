import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuard', () => {
  const jwtService = {
    verifyAsync: jest.fn(),
  } as unknown as JwtService;
  const guard = new JwtAuthGuard(jwtService);

  function contextWithAuthorization(authorization?: string) {
    const request = { headers: { authorization } };

    return {
      switchToHttp: () => ({
        getRequest: () => request,
      }),
    } as ExecutionContext;
  }

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('autoriza um token JWT válido', async () => {
    (jwtService.verifyAsync as jest.Mock).mockResolvedValue({
      sub: 'user-id',
    });

    const result = await guard.canActivate(
      contextWithAuthorization('Bearer token-valido'),
    );

    expect(result).toBe(true);
    expect(jwtService.verifyAsync).toHaveBeenCalledWith(
      'token-valido',
    );
  });

  it('rejeita requisição sem token', async () => {
    await expect(
      guard.canActivate(contextWithAuthorization()),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});

