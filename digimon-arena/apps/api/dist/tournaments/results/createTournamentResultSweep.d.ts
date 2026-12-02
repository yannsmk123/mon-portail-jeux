import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    accounts: AccountStore;
    standings: (tournamentId: string) => Promise<readonly {
        participantId: string;
    }[]>;
    intervalMs?: number;
};
export declare function createTournamentResultSweep({ accounts, standings, intervalMs, }: Params): (now: number) => Promise<number>;
export {};
//# sourceMappingURL=createTournamentResultSweep.d.ts.map