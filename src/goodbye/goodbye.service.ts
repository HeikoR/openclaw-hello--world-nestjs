import { Injectable } from '@nestjs/common';

@Injectable()
export class GoodbyeService {
  getGoodbye(): string {
    return 'Tschüss!';
  }
}
