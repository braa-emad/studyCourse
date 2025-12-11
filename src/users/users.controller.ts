import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
  Query,
  Ip,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdatedUserDto } from './dto/update-user.dto';
import { Throttle, SkipThrottle } from '@nestjs/throttler';
import { MyLoggerService } from 'src/my-logger/my-logger.service';

// if you wrote @skipthrottler it will skip all the requests bellow it
// to skip only the next and single request use @skipthrottler({default : false})
// we can overwrite the limit of the throttler objects that we make @throttle({short: {ttl:2000, limit:1}})
@Controller('users')
export class UsersController {
  constructor(private readonly userserrvice: UsersService) {}
  private readonly logger = new MyLoggerService(UsersController.name);
  @Get()
  findAll(@Query() query) {
    return this.userserrvice.findAll(query.role);
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userserrvice.findOne(id);
  }
  @Post()
  create(@Ip() Ip: string, @Body() createUserDto: CreateUserDto) {
    this.logger.log(`Request from This IP to create an new user\t${Ip}`, UsersController.name);

    return this.userserrvice.create(createUserDto);
  }
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatedUserDto: UpdatedUserDto) {
    return this.userserrvice.update(id, updatedUserDto);
  }
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userserrvice.delete(id);
  }
}
