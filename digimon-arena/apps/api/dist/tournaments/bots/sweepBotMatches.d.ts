import type { AccountStore } from "../../accounts/AccountStore.js";
import type { BotMatchDriver } from "./BotMatchDriver.js";
/**
 * Nudges every bot-involved confrontation forward by one step.
 *
 * This is what makes the whole slice reachable without anybody watching: composed into the deadline
 * worker's sweep, it is the thing that notices a bot is due in a room and puts it there. One step
 * per match per pass, never a game played inside the pass — a best-of-three between two bots is
 * minutes of play, and a worker tick that waited for it would stop applying deadlines for every
 * other tournament in the system.
 *
 * Each match is isolated: a failure on one is logged and the sweep carries on, because the reason
 * one confrontation is stuck is never a reason to stop the rest.
 *
 * Returns how many matches were advanced, which is what the worker logs.
 */
export declare function createBotMatchSweep(input: {
    accounts: AccountStore;
    driver: () => Promise<BotMatchDriver>;
}): (now: number) => Promise<number>;
//# sourceMappingURL=sweepBotMatches.d.ts.map