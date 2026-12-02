export declare class ProviderError extends Error {
    readonly status: number;
    readonly retryAfter?: number | undefined;
    constructor(status: number, retryAfter?: number | undefined);
}
//# sourceMappingURL=ProviderError.d.ts.map