import { PartyService } from './party.service';
export declare class PartyController {
    private readonly partyService;
    constructor(partyService: PartyService);
    getParty(): {
        message: string;
    };
}
