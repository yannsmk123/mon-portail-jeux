import type { AccountStore } from "#api/accounts/AccountStore";
import type { ArbitrationResult } from "#api/tournaments/arbitration/ArbitrationService";
type Params = {
    accounts: AccountStore;
    tournamentId: string;
    actorAccountId: string;
    firstMatchId: string;
    firstSeat: 0 | 1;
    secondMatchId: string;
    secondSeat: 0 | 1;
    reason: string;
    commandId?: string;
    now?: number;
};
export declare function swapTournamentPairings(input: Params): Promise<ArbitrationResult<void>>;
export {};
//# sourceMappingURL=swapTournamentPairings.d.ts.map