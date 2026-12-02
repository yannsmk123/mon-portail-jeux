import type { LiveSearchFallback } from "#api/bot/search/LiveSearchFallback";
export declare class LiveSearchFailure extends Error {
    readonly fallback: LiveSearchFallback;
    constructor({ fallback, message }: {
        fallback: LiveSearchFallback;
        message: string;
    });
}
//# sourceMappingURL=LiveSearchFailure.d.ts.map