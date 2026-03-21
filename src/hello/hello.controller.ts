import { Controller, Get } from '@nestjs/common';

@Controller('api')
export class HelloController {
  @Get('hello')
  getHello(): { message: string } {
    return { message: 'Hello World' };
  }
}
