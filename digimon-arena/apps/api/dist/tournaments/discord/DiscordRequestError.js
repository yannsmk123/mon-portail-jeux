export class DiscordRequestError extends Error {
    constructor(status, retryAfterMs = 0) {
        super(`discord_${status}`);
        this.status = status;
        this.retryAfterMs = retryAfterMs;
    }
}
