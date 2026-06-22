import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'host' })
  @IsString()
  @Length(3, 50)
  username: string;

  @ApiProperty({ example: 'host' })
  @IsString()
  @Length(4, 72)
  password: string;
}
