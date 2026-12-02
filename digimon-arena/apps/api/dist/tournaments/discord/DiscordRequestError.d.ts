export declare class DiscordRequestError extends Error {
    readonly status: number;
    readonly retryAfterMs: number;
    constructor(status: number, retryAfterMs?: number);
}
//# sourceMappingURL=DiscordRequestError.d.ts.map