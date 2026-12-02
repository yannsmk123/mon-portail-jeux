import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * Pay by moving a permanent from the breeding area into the battle area.
 */
export declare function payMoveToBattleAreaCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean>;
/**
 * Pay by digivolving — the cost runs the digivolve action and reads its result.
 */
export declare function payDigivolveCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean>;
/**
 * Pay by suspending permanents.
 */
export declare function paySuspendCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}, opts?: {
    deferSuspendTriggers?: boolean;
}): Promise<boolean>;
/**
 * Pay by unsuspending permanents.
 */
export declare function payUnsuspendCost(ctx: EffectContext, cost: Cost): Promise<boolean>;
/**
 * Pay by unsuspending permanents matching a printed name.
 */
export declare function payUnsuspendNamedCost(ctx: EffectContext, cost: Cost): Promise<boolean>;
/**
 * Pay by deleting one's own permanents.
 */
export declare function payDeleteOwnCost(ctx: EffectContext, cost: Cost): Promise<boolean>;
//# sourceMappingURL=permanents.d.ts.map