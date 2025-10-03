import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { HelloService } from './hello.service';

//incoming requests and return responses to the client
// get, post, put, delete
//decorators --> @Get, @Post, @Put, @Delete
//route --> /hello

@Controller('hello')
export class HelloController {
  constructor(private readonly helloService: HelloService) {}

  @Get()
  getHello(): string {
    return this.helloService.getHello();
  }

  @Get('user/:name')
  getHelloWithName(
    @Param('name')
    name: string,
  ): string {
    return this.helloService.getHelloWithName(name);
  }

  @Get('q')
  getHelloWithQuery(@Query('name') name: string): string {
    return this.helloService.getHelloWithName(name);
  }
}
