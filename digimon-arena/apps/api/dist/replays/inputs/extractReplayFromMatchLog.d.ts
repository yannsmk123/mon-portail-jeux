import type { ReplayRecord } from "#api/replays/inputs/types";
export declare function extractReplayFromMatchLog({ logDirectory, matchId, signal, }: {
    logDirectory: string;
    matchId: string;
    signal?: AbortSignal;
}): Promise<ReplayRecord>;
//# sourceMappingURL=extractReplayFromMatchLog.d.ts.map