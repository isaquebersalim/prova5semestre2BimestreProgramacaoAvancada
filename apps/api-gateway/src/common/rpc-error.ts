import {
  HttpException,
  InternalServerErrorException,
} from '@nestjs/common';

interface RpcError {
  statusCode?: number;
  error?: string;
  message?: string;
}

export function throwHttpFromRpc(error: RpcError): never {
  if (error?.statusCode && error?.message) {
    throw new HttpException(
      {
        statusCode: error.statusCode,
        error: error.error ?? 'RPC_ERROR',
        message: error.message,
      },
      error.statusCode,
    );
  }

  throw new InternalServerErrorException(
    'Não foi possível comunicar com o microsserviço.',
  );
}

