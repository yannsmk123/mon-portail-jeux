import type { PoolClient } from "pg";
import type { DeckSnapshot } from "#api/accounts/AccountStore";
type Params = {
    db: PoolClient;
    matchId: string;
    roomId: string;
    origin: "ranked" | "tournament";
    format: string;
    accountIds: [string, string];
    decks: [DeckSnapshot, DeckSnapshot];
    winnerAccountId: string | null;
    finishedAt: number;
};
export declare function recordCompetitiveFacts({ db, matchId, roomId, origin, format, accountIds, winnerAccountId, finishedAt, }: Params): Promise<void>;
export {};
//# sourceMappingURL=recordCompetitiveFacts.d.ts.map