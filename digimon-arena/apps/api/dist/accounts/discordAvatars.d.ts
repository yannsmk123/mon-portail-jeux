import type { AccountStore } from "./AccountStore.js";
/** Resolves a Discord user's current avatar URL, or null when they have none. Throws when Discord can't answer. */
export type DiscordAvatarSource = (discordUserId: string) => Promise<string | null>;
export declare const MANUAL_REFRESH_COOLDOWN_MS = 60000;
export declare const MANUAL_REFRESH_TIMEOUT_MS = 5000;
export declare const BACKFILL_TIMEOUT_MS = 10000;
export declare function discordAvatarUrl(discordUserId: string, avatarHash: string | null | undefined): string | null;
export declare class DiscordRateLimitError extends Error {
    readonly retryAfterMs: number;
    constructor(retryAfterMs: number);
}
export declare function discordAvatarSourceFromEnvironment(timeoutMs: number): DiscordAvatarSource | undefined;
export type ManualRefreshResult = {
    status: "refreshed";
    avatarUrl: string | null;
} | {
    status: "not_discord" | "cooldown" | "rate_limited" | "failed";
};
/**
 * Refreshes one account's Discord avatar on the player's request. The `avatar_checked_at` claim doubles as the
 * per-account cooldown, so it holds across API replicas.
 */
export declare function refreshDiscordAvatarNow(store: AccountStore, source: DiscordAvatarSource, accountId: string, now?: number): Promise<ManualRefreshResult>;
/**
 * Fills the avatar of every Discord account that was never checked.
 * A failed account stays claimed; the player can refresh it from the player menu. A rate limit
 * waits Discord's `retry-after` and retries the same account; every API replica runs this backfill, and
 * together they share one Discord bucket.
 */
export declare function backfillDiscordAvatars(store: AccountStore, source: DiscordAvatarSource, delay?: (ms: number) => Promise<unknown>): Promise<number>;
//# sourceMappingURL=discordAvatars.d.ts.map