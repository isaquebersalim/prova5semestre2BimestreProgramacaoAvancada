import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  ClientsModule,
  Transport,
} from '@nestjs/microservices';

export const USER_SERVICE = 'USER_SERVICE';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: USER_SERVICE,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (config: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: config.get<string>(
              'USER_SERVICE_HOST',
              '127.0.0.1',
            ),
            port: config.get<number>('USER_SERVICE_PORT', 3001),
          },
        }),
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class MicroservicesModule {}

