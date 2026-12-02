import type { TournamentCircuitLeaderboard, TournamentCircuitStanding, TournamentCircuitSummary, TournamentCircuitView } from "@aegis/shared/tournaments/circuits/TournamentCircuitContracts";
import type { AccountStore } from "#api/accounts/AccountStore";
import type { TournamentCircuitRecord } from "#api/tournaments/circuits/TournamentCircuitRecord";
import type { ValidatedTournamentCircuit } from "#api/tournaments/circuits/validateCreateTournamentCircuit";
export declare const CIRCUIT_LEADERBOARD_PAGE_SIZE = 50;
type CreateParams = {
    createdBy: string;
    circuit: ValidatedTournamentCircuit;
    now: number;
};
type LeaderboardParams = {
    circuitId: string;
    page: number;
    accountId?: string;
};
type CancelOutcome = {
    kind: "not_found";
} | {
    kind: "closed";
} | {
    kind: "cancelled";
    openTournamentIds: string[];
};
export declare class TournamentCircuitStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    create({ createdBy, circuit, now }: CreateParams): Promise<TournamentCircuitView>;
    find(id: string): Promise<TournamentCircuitRecord | undefined>;
    list(now: number): Promise<TournamentCircuitSummary[]>;
    view(id: string, now: number): Promise<TournamentCircuitView | undefined>;
    cancel(id: string): Promise<CancelOutcome>;
    standings(circuitId: string): Promise<TournamentCircuitStanding[]>;
    liveStandings(circuitId: string): Promise<TournamentCircuitStanding[]>;
    leaderboard({ circuitId, page, accountId, }: LeaderboardParams): Promise<TournamentCircuitLeaderboard | undefined>;
    private scoredCircuitIds;
}
export {};
//# sourceMappingURL=TournamentCircuitStore.d.ts.map