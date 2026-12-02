import type { PoolClient } from "pg";
type Params = {
    db: PoolClient;
    pairId: string;
    roomId: string;
    matchId: string;
    matchLogId?: string;
    winnerAccountId: string | null;
};
export declare function recordRankedResult({ db, pairId, roomId, matchId, matchLogId, winnerAccountId, }: Params): Promise<void>;
export {};
//# sourceMappingURL=recordRankedResult.d.ts.map