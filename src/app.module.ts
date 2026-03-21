import { Module } from '@nestjs/common';
import { HelloModule } from './hello/hello.module';
import { GoodbyeModule } from './goodbye/goodbye.module';
import { PartyModule } from './party/party.module';
import { HealthController } from './health.controller';

@Module({
  imports: [HelloModule, GoodbyeModule, PartyModule],
  controllers: [HealthController],
})
export class AppModule {}
