import { readFile } from "node:fs/promises";
import { extractReplay, ReplayExtractionError } from "#api/replays/inputs/extract";
import { matchReplayLogPath } from "#api/replays/inputs/matchReplayLogPath";
export async function extractReplayFromMatchLog({ logDirectory, matchId, signal, }) {
    const path = matchReplayLogPath({ logDirectory, matchId });
    if (!path)
        throw new ReplayExtractionError(`Not a match id: ${JSON.stringify(matchId.slice(0, 64))}`);
    const contents = await readFile(path, { encoding: "utf8", ...(signal ? { signal } : {}) });
    return extractReplay(contents.split("\n"), matchId);
}
