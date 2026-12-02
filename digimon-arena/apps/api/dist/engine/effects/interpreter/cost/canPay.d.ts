import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * An unsuspend cost is paid only by a permanent that actually turns. A suspended Digimon
 * under "can't unsuspend" (EX13-040, EX13-044) can't pay it (Discord 1555307344550694942).
 */
export declare function canUnsuspendForCost(ctx: EffectContext, permanent: {
    permanentId: string;
    isSuspended: boolean;
}): boolean;
/**
 * A suspend cost is paid only by a permanent that actually turns. A Tamer under "can't
 * suspend" (BT20-084, EX13-022) can't pay it (Discord 1557228631808548887).
 */
export declare function canSuspendForCost(ctx: EffectContext, permanent: {
    permanentId: string;
    isSuspended: boolean;
}): boolean;
export declare function canPayCost(ctx: EffectContext, cost: Cost): boolean;
/**
 * Pay an action's cost. Returns true if paid (or no cost); false if unpayable.
 * When `out` is supplied, records the number of cards actually paid (for a variable
 * "up to N" cost whose paid count drives the parent action's scaling — BT7-040).
 */
export declare function costIsAskedAsSelection(cost: Cost | undefined): boolean;
//# sourceMappingURL=canPay.d.ts.map