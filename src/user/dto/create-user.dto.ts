import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  @ApiProperty({ type: String })
  name: string;

  @IsEmail()
  @ApiProperty({ type: String })
  email: string;

  @IsOptional()
  @ApiProperty({ type: String, required: false })
  password: string;

  @IsOptional()
  @ApiProperty({ type: Number, required: false })
  @IsNumber()
  age?: number;
}
