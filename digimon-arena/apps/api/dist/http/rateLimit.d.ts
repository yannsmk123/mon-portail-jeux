export type RateLimiter = (key: string, now?: number) => boolean;
export type TokenBucketOptions = {
    capacity: number;
    refillMs: number;
};
/**
 * In-memory token bucket for low-risk operational throttling keyed by account or caller.
 * Blue/green instances have independent buckets, so this is not an authorization or security seam.
 */
export declare function tokenBucketLimiter(options: TokenBucketOptions): RateLimiter;
//# sourceMappingURL=rateLimit.d.ts.map