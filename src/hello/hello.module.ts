import { Module } from '@nestjs/common';
import { HelloService } from './hello.service';
import { HelloController } from './hello.controller';

//

@Module({
  controllers: [HelloController],
  providers: [HelloService],
  imports: [], //import other modules here if needed
  exports: [HelloService], //export services or modules here if needed
})
export class HelloModule {}
