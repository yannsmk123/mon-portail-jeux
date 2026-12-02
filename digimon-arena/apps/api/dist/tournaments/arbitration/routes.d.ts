import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "../../accounts/AccountStore.js";
import type { ArbitrationService } from "./ArbitrationService.js";
import { type RateLimiter } from "./rateLimit.js";
export type ArbitrationRouteDeps = {
    app: Express;
    accounts: AccountStore;
    arbitration: ArbitrationService;
    /** The session lookup the surrounding route module already owns, so there is one cookie reader. */
    session: (req: Request) => Promise<AuthSession | undefined>;
    limiter?: RateLimiter;
    closeRooms?: (roomIds: readonly string[]) => Promise<void>;
};
/**
 * The organizer's HTTP surface.
 *
 * Installed separately from the account routes rather than folded into them: these five endpoints
 * are the only ones in the API that overrule a recorded result, and keeping them in their own module
 * — with their own rate limit and their own refusal vocabulary — is what makes "who may change a
 * result, and how often" a question with one file for an answer.
 *
 * Every command takes a `reason` and an optional `commandId`. The reason is refused when blank
 * (400), not defaulted; the id makes a retry a replay instead of a second decision.
 */
export declare function installArbitrationRoutes({ app, arbitration, session, limiter, closeRooms, }: ArbitrationRouteDeps): void;
//# sourceMappingURL=routes.d.ts.map