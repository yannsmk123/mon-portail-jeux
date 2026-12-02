import type { ReplayRecord } from "../replays/inputs/types.js";
import type { FeedbackStore } from "./FeedbackStore.js";
import type { ReplayFailure, ReplayOutcome } from "./GitHubIssueTracker.js";
/** How long a report waits for its replay before it is filed without one. */
export declare const DEFAULT_REPLAY_CAPTURE_TIMEOUT_MS = 3000;
export declare const DEFAULT_MAX_RECORD_CHARS = 2000000;
/** Reads one match's replay out of the logs; it must stop reading when `signal` aborts. */
export type ReplayExtractor = (matchId: string, signal: AbortSignal) => Promise<ReplayRecord>;
export type ReplayCapturerOptions = {
    logDir: string;
    timeoutMs?: number;
    maxConcurrent?: number;
    maxRecordChars?: number;
    extract?: ReplayExtractor;
};
/**
 * Copies a match's replay out of the logs, within a time budget and a concurrency cap. It never
 * throws: every failure becomes a {@link ReplayFailure} the report can carry.
 */
export declare class ReplayCapturer {
    private running;
    private readonly timeoutMs;
    private readonly maxConcurrent;
    /** Largest serialized record kept (`AEGIS_REPLAY_MAX_CHARS`). */
    readonly maxRecordChars: number;
    private readonly extract;
    constructor(options: ReplayCapturerOptions);
    /**
     * Reads `AEGIS_REPLAY_CAPTURE_TIMEOUT_MS` (default 3000) and the log directory; returns undefined
     * when `AEGIS_REPLAY_CAPTURE_ENABLED=false`.
     */
    static fromEnvironment(env?: NodeJS.ProcessEnv): ReplayCapturer | undefined;
    capture(matchId: string): Promise<ReplayRecord | {
        failure: ReplayFailure;
        detail?: string;
    }>;
}
/**
 * Captures and stores the replay of the match a report was filed from. Never throws and never
 * blocks longer than the capturer's budget plus one insert: the report is already saved, and a
 * replay is a bonus on top of it.
 */
export declare function captureReportReplay(store: FeedbackStore, capturer: ReplayCapturer, reportId: number, matchId: string): Promise<ReplayOutcome>;
//# sourceMappingURL=replayCapture.d.ts.map