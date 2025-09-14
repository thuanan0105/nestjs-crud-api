import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IsNotEmpty } from 'class-validator';

export class ResponseUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({ type: String })
  @IsNotEmpty()
  id: string;
}
