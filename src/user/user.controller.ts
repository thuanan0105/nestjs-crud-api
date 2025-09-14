import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ResponseUserDto } from './dto/response-user.dto';

@ApiTags('User')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // @Post()
  // @ApiOperation({ summary: 'Create a new user' })
  // @ApiBody({
  //   type: CreateUserDto,
  //   description: 'Data needed to create a new user',
  //   examples: {
  //     example1: {
  //       summary: 'Create User Example',
  //       value: {
  //         id: '123e4567-e89b-12d3-a456-426614174000',
  //         name: 'John Doe',
  //         email: 'john.doe@example.com',
  //         password: 'strongPassword123',
  //         age: 30,
  //       },
  //     },
  //   },
  // })
  // @ApiResponse({
  //   status: HttpStatus.CREATED,
  //   description: 'The user has been successfully created.',
  //   type: ResponseUserDto,
  // })
  // create(@Body() dto: CreateUserDto) {
  //   return this.userService.create(dto);
  // }

  @Get()
  @ApiOperation({ summary: 'Retrieve all users' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of all users',
    type: [ResponseUserDto],
  })
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a user by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The user with the specified ID',
    type: ResponseUserDto,
  })
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a user by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The user has been successfully updated.',
    type: ResponseUserDto,
  })
  update(@Param('id') id: string, @Body() dto: Partial<UpdateUserDto>) {
    return this.userService.update(+id, dto);
  }

  @Delete(':id')
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'The user has been successfully deleted.',
  })
  @ApiOperation({ summary: 'Delete a user by ID' })
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
