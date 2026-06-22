import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length, MaxLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Maria Silva' })
  @IsString()
  @Length(2, 100)
  name: string;

  @ApiProperty({ example: 'maria@email.com' })
  @IsEmail()
  @MaxLength(150)
  email: string;

  @ApiProperty({ example: '12345678', minLength: 8 })
  @IsString()
  @Length(8, 72)
  password: string;
}

