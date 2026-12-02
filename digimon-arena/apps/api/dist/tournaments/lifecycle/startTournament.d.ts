import type { AccountStore } from "#api/accounts/AccountStore";
import type { BotSeatingStore } from "#api/tournaments/bots/BotSeatingStore";
import type { EliminationStore } from "#api/tournaments/elimination/EliminationStore";
import { type OpenEliminationOutcome } from "#api/tournaments/lifecycle/openEliminationEvent";
import type { ParticipantFailure, ParticipantRecord, ParticipantStore } from "#api/tournaments/participants/ParticipantStore";
import type { SwissProgram } from "#api/tournaments/swiss/SwissProgram";
type Params = {
    tournamentId: string;
    accounts: AccountStore;
    participants: ParticipantStore;
    bots: BotSeatingStore;
    elimination: EliminationStore;
    swiss: SwissProgram;
    now?: number;
};
export type StartTournamentOutcome = {
    kind: "not_found";
} | {
    kind: "elimination";
    opened: OpenEliminationOutcome;
} | {
    kind: "swiss_check_in_failed";
    reason: ParticipantFailure;
} | {
    kind: "swiss";
    participants: ParticipantRecord[];
    program: Awaited<ReturnType<SwissProgram["startTournamentProgram"]>>;
};
export declare function startTournament({ tournamentId, accounts, participants, bots, elimination, swiss, now, }: Params): Promise<StartTournamentOutcome>;
export {};
//# sourceMappingURL=startTournament.d.ts.map