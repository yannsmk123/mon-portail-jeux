import type { MatchHistoryFilter, MatchHistoryRecord } from "@aegis/shared/replays";
import type { Queryable } from "#api/db/migrator";
type Params = {
    db: Queryable;
    accountId: string;
    filter: MatchHistoryFilter;
};
export declare function getDeckRecentResults({ db, accountId, filter, }: Params): Promise<Array<MatchHistoryRecord["result"]>>;
export {};
//# sourceMappingURL=getDeckRecentResults.d.ts.map