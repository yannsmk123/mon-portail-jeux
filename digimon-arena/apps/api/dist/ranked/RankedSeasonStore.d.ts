import type { AccountStore } from "#api/accounts/AccountStore";
import type { RankedLeaderboard, RankedSeason, RankedMatchup } from "@aegis/shared/ranked/RankedContracts";
type LeaderboardParams = {
    seasonId?: number;
    format: string;
    region?: string;
    page: number;
    accountId?: string;
};
type MatchupParams = {
    origin: string;
    format: string;
    region?: string;
    from: number;
    until: number;
    page: number;
};
export declare class RankedSeasonStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    getSeasons(now?: number): Promise<RankedSeason[]>;
    getLeaderboard({ seasonId, format, region, page, accountId }: LeaderboardParams): Promise<RankedLeaderboard>;
    finalizeSeasons(now?: number): Promise<void>;
    getMatchups({ origin, format, region, from, until, page }: MatchupParams): Promise<RankedMatchup[]>;
}
export {};
//# sourceMappingURL=RankedSeasonStore.d.ts.map