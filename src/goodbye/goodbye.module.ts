import { Module } from '@nestjs/common';
import { GoodbyeController } from './goodbye.controller';
import { GoodbyeService } from './goodbye.service';

@Module({
  controllers: [GoodbyeController],
  providers: [GoodbyeService],
})
export class GoodbyeModule {}
