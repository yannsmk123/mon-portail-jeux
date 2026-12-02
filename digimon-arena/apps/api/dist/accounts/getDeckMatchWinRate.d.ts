import type { MatchHistoryFilter, MatchWinRate } from "@aegis/shared/replays";
import type { Queryable } from "#api/db/migrator";
type Params = {
    db: Queryable;
    accountId: string;
    filter: MatchHistoryFilter;
    compositionSignature?: string;
    changedAt?: number;
    matchLimit?: number;
};
export declare function getDeckMatchWinRate({ db, accountId, filter, compositionSignature, changedAt, matchLimit, }: Params): Promise<MatchWinRate>;
export {};
//# sourceMappingURL=getDeckMatchWinRate.d.ts.map