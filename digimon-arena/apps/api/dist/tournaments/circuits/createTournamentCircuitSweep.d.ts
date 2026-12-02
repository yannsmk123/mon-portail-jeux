import type { AccountStore } from "#api/accounts/AccountStore";
import type { BotSeatingStore } from "#api/tournaments/bots/BotSeatingStore";
import type { DiscordRestClient } from "#api/tournaments/discord/DiscordRestClient";
import type { EliminationStore } from "#api/tournaments/elimination/EliminationStore";
import type { ParticipantStore } from "#api/tournaments/participants/ParticipantStore";
import type { SwissProgram } from "#api/tournaments/swiss/SwissProgram";
type Params = {
    accounts: AccountStore;
    participants: ParticipantStore;
    bots: BotSeatingStore;
    elimination: EliminationStore;
    swiss: SwissProgram;
    env?: NodeJS.ProcessEnv;
    discord?: DiscordRestClient;
    intervalMs?: number;
};
type CircuitSweep = {
    start: (now: number) => Promise<number>;
    maintain: (now: number) => Promise<number>;
};
export declare function createTournamentCircuitSweep({ accounts, participants, bots, elimination, swiss, env, discord, intervalMs, }: Params): CircuitSweep;
export {};
//# sourceMappingURL=createTournamentCircuitSweep.d.ts.map