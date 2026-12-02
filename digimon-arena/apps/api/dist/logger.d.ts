export declare const logDirectory: string;
export declare const logMaxBytes: number;
export declare function withMatchLog<T>(matchId: string, roomId: string, action: () => T): T;
export declare function serializeLog(value: unknown): string;
/**
 * Observe every log line this process writes, as the exact JSON text the log files receive
 * (without the trailing newline). Under test, INFO lines are still produced for sinks even
 * though nothing is written to stdout or disk. Returns the function that stops observing.
 */
export declare function addLogSink(sink: (line: string) => void): () => void;
export declare function addMatchReplayLogSink(sink: (matchId: string, line: string) => void): () => void;
export declare const log: (...args: unknown[]) => void;
export declare const logError: (...args: unknown[]) => void;
export declare const flushLogs: () => Promise<void>;
//# sourceMappingURL=logger.d.ts.map