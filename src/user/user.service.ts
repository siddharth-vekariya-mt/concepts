import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
  // injecting services from other modules
  // hello module must export hello SERVICE
  // user module must import hello MODULE
  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      {
        id: 1,
        name: 'Obama',
      },
      {
        id: 2,
        name: 'Smith',
      },
      {
        id: 3,
        name: 'John',
      },
    ];
  }

  getUserById(id: number) {
    return this.getAllUsers().find((user) => user.id === id);
  }

  getWelcomeMsg(id: number) {
    const user = this.getUserById(id);
    if (!user) {
      return 'User not found!';
    }
    return this.helloService.getHelloWithName(user?.name);
  }
}
