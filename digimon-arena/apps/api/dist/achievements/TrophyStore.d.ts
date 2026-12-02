import type { TrophyCabinet } from "@aegis/shared/achievements/TrophyContracts";
import type { AccountStore } from "#api/accounts/AccountStore";
import type { TournamentDiscordContext } from "#api/tournaments/discord/TournamentDiscordContext";
type SweepParams = {
    standings: TournamentDiscordContext["standings"];
    now: number;
};
export declare class TrophyStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    getTrophies(accountId: string): Promise<TrophyCabinet>;
    sweepTournamentTrophies({ standings, now }: SweepParams): Promise<number>;
    private runTransaction;
}
export {};
//# sourceMappingURL=TrophyStore.d.ts.map