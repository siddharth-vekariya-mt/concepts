import { Injectable } from '@nestjs/common';

//business logic
// POST : create
// GET : read
// PUT : update
// DELETE : delete
//CRUD operations
//DB operations
//external API calls
//services can be injected into controllers or other services

@Injectable()
export class HelloService {
  getHello(): string {
    return 'Hello NestJS!';
  }

  getHelloWithName(name: string): string {
    return `Hello ${name}, Welcome to NestJS!`;
  }
}
