import type { MatchHistoryExportRecord } from "@aegis/shared/replays/MatchHistoryExport";
import type { Queryable } from "#api/db/migrator";
type Params = {
    db: Queryable;
    accountId: string;
};
export declare function getMatchHistoryExport({ db, accountId }: Params): Promise<MatchHistoryExportRecord[]>;
export {};
//# sourceMappingURL=getMatchHistoryExport.d.ts.map