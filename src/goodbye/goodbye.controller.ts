import { Controller, Get } from '@nestjs/common';

@Controller('api')
export class GoodbyeController {
  @Get('goodbye')
  getGoodbye(): { message: string } {
    return { message: 'Tschüss!' };
  }
}
