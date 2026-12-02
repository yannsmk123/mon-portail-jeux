import type { Intent } from "@aegis/shared";
import { type ReplayRecord } from "./types.js";
/** Keep only the fields the intent's type defines; an unknown type keeps only its `type`. */
export declare function sanitizeIntent(intent: {
    type: string;
} & Record<string, unknown>): Intent;
/** Thrown when the logs of a match cannot be turned into a complete replay. */
export declare class ReplayExtractionError extends Error {
    name: string;
}
/**
 * Build the replay of one match from JSONL log lines (any order of segments; any amount of other
 * matches' lines). Malformed and truncated lines are skipped, as `tools/match-logs.mjs` does.
 *
 * Throws {@link ReplayExtractionError} when the match has no `replay.header` (no seed), or when
 * either seat was never given a deck.
 */
export declare function extractReplay(lines: Iterable<string>, matchId: string): ReplayRecord;
/** {@link extractReplay} over every `api-*.jsonl` segment in `dir`. */
export interface ExtractFromLogDirOptions {
    /** Stops reading as soon as it aborts; the promise then rejects with the abort reason. */
    signal?: AbortSignal;
    /** Skips segments last written before this time (ms since epoch), e.g. the 12h log retention. */
    modifiedAfter?: number;
}
/**
 * Streams every `api-*.jsonl` segment in `dir`, keeps only the lines that name the match, and builds
 * the record from them. Memory is bounded by that one match's own lines. Segment names do not sort
 * chronologically, so order comes from each line's `replaySeq`, not from the files.
 */
export declare function extractReplayFromLogDir(dir: string, matchId: string, options?: ExtractFromLogDirOptions): Promise<ReplayRecord>;
//# sourceMappingURL=extract.d.ts.map