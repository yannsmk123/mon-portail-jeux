import type { DeckPerformanceRecord } from "@aegis/shared/decks/DeckPerformanceRecord";
import type { MatchHistoryFilter } from "@aegis/shared/replays";
import type { Queryable } from "#api/db/migrator";
type Params = {
    db: Queryable;
    accountId: string;
    filter: MatchHistoryFilter;
    decks: Array<{
        id: string;
        name: string;
    }>;
    matchLimit?: number;
};
export declare function getDeckPerformanceRecords({ db, accountId, filter, decks, matchLimit, }: Params): Promise<DeckPerformanceRecord[]>;
export {};
//# sourceMappingURL=getDeckPerformanceRecords.d.ts.map