import { Controller, Get } from '@nestjs/common';
import { PartyService } from './party.service';

@Controller('api')
export class PartyController {
  constructor(private readonly partyService: PartyService) {}

  @Get('party')
  getParty(): { message: string } {
    return { message: this.partyService.getParty() };
  }
}
