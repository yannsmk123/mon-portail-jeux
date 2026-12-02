/**
 * Keeps 12 hours of logs, so they cannot fill the server's disk. A segment goes once its last
 * write is older than that; the segment being written is always newer, so it is never removed.
 */
export declare function pruneLogs(directory: string, now?: number): void;
export declare class LocalLogWriter {
    private readonly directory;
    private readonly maxBytes;
    private readonly maxBufferedBytes;
    private stream?;
    private date;
    private bytes;
    private dropped;
    private readonly pending;
    private readonly timer;
    constructor(directory: string, maxBytes?: number, maxBufferedBytes?: number);
    private prune;
    private report;
    private finish;
    write(line: string): void;
    close(): Promise<void>;
}
//# sourceMappingURL=localLogWriter.d.ts.map