import type { AccountStore } from "#api/accounts/AccountStore";
import type { BotSeatingStore } from "#api/tournaments/bots/BotSeatingStore";
import type { EliminationStore } from "#api/tournaments/elimination/EliminationStore";
import type { ParticipantStore } from "#api/tournaments/participants/ParticipantStore";
import type { SwissProgram } from "#api/tournaments/swiss/SwissProgram";
type Params = {
    accounts: AccountStore;
    participants: ParticipantStore;
    bots: BotSeatingStore;
    elimination: EliminationStore;
    swiss: SwissProgram;
    now: number;
};
export declare function startDueTournaments(params: Params): Promise<number>;
export {};
//# sourceMappingURL=startDueTournaments.d.ts.map