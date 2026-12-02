export const MANUAL_REFRESH_COOLDOWN_MS = 60_000;
export const MANUAL_REFRESH_TIMEOUT_MS = 5000;
export const BACKFILL_TIMEOUT_MS = 10_000;
const BACKFILL_BATCH = 20;
const BACKFILL_DELAY_MS = 250;
const BACKFILL_RATE_LIMIT_ATTEMPTS = 5;
export function discordAvatarUrl(discordUserId, avatarHash) {
    return avatarHash ? `https://cdn.discordapp.com/avatars/${discordUserId}/${avatarHash}.png` : null;
}
export class DiscordRateLimitError extends Error {
    constructor(retryAfterMs) {
        super("Discord rate limit reached");
        this.retryAfterMs = retryAfterMs;
    }
}
export function discordAvatarSourceFromEnvironment(timeoutMs) {
    const token = process.env.DISCORD_BOT_TOKEN;
    if (!token)
        return undefined;
    return async (discordUserId) => {
        const response = await fetch(`https://discord.com/api/v10/users/${discordUserId}`, {
            headers: { Authorization: `Bot ${token}` },
            signal: AbortSignal.timeout(timeoutMs),
        });
        if (response.status === 429)
            throw new DiscordRateLimitError(Number(response.headers.get("retry-after") ?? 1) * 1000);
        if (!response.ok)
            throw new Error(`Discord user lookup failed with ${response.status}`);
        const user = (await response.json());
        return discordAvatarUrl(discordUserId, user.avatar);
    };
}
async function applyCheck(store, source, check) {
    const avatarUrl = await source(check.discordUserId);
    await store.setAvatarUrl(check.accountId, avatarUrl);
    return avatarUrl;
}
/**
 * Refreshes one account's Discord avatar on the player's request. The `avatar_checked_at` claim doubles as the
 * per-account cooldown, so it holds across API replicas.
 */
export async function refreshDiscordAvatarNow(store, source, accountId, now = Date.now()) {
    const [check] = await store.claimDiscordAvatarChecks({
        staleBefore: now - MANUAL_REFRESH_COOLDOWN_MS,
        limit: 1,
        accountId,
    });
    if (!check)
        return { status: (await store.discordUserId(accountId)) ? "cooldown" : "not_discord" };
    try {
        return { status: "refreshed", avatarUrl: await applyCheck(store, source, check) };
    }
    catch (error) {
        await store.releaseDiscordAvatarCheck(check);
        return { status: error instanceof DiscordRateLimitError ? "rate_limited" : "failed" };
    }
}
/**
 * Fills the avatar of every Discord account that was never checked.
 * A failed account stays claimed; the player can refresh it from the player menu. A rate limit
 * waits Discord's `retry-after` and retries the same account; every API replica runs this backfill, and
 * together they share one Discord bucket.
 */
export async function backfillDiscordAvatars(store, source, delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))) {
    let refreshed = 0;
    for (;;) {
        const checks = await store.claimDiscordAvatarChecks({ staleBefore: 0, limit: BACKFILL_BATCH });
        if (checks.length === 0)
            return refreshed;
        for (const [index, check] of checks.entries()) {
            for (let attempt = 1;; attempt++) {
                try {
                    await applyCheck(store, source, check);
                    refreshed++;
                    break;
                }
                catch (error) {
                    if (!(error instanceof DiscordRateLimitError))
                        break;
                    if (attempt === BACKFILL_RATE_LIMIT_ATTEMPTS) {
                        for (const unchecked of checks.slice(index))
                            await store.releaseDiscordAvatarCheck(unchecked);
                        return refreshed;
                    }
                    await delay(error.retryAfterMs);
                }
            }
            await delay(BACKFILL_DELAY_MS);
        }
    }
}
