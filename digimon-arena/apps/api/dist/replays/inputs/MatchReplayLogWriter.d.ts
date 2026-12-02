export declare class MatchReplayLogWriter {
    private readonly logDirectory;
    private readonly report;
    private readonly directory;
    private readonly queues;
    private readonly timer;
    constructor(logDirectory: string, report?: (error: unknown) => void);
    readonly write: (matchId: string, line: string) => void;
    prune(now?: number): Promise<void>;
    close(): Promise<void>;
    private append;
}
//# sourceMappingURL=MatchReplayLogWriter.d.ts.map