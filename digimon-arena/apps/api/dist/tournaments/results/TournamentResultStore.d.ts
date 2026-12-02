import type { TournamentResultExport } from "@aegis/shared/tournaments/TournamentResultExport";
import type { AccountStore } from "#api/accounts/AccountStore";
type SweepParams = {
    standings: (tournamentId: string) => Promise<readonly {
        participantId: string;
    }[]>;
    now: number;
};
type ExportLookup = {
    kind: "not_found";
} | {
    kind: "found";
    organizerId: string;
    payload: TournamentResultExport | null;
};
export declare class TournamentResultStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    findExport(tournamentId: string): Promise<ExportLookup>;
    sweepFinishedTournaments({ standings, now }: SweepParams): Promise<number>;
    private runTransaction;
}
export {};
//# sourceMappingURL=TournamentResultStore.d.ts.map