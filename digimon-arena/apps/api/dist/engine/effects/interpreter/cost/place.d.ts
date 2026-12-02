import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * Pay a `place` cost: put cards under a permanent, or route them elsewhere.
 */
export declare function payPlaceCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean>;
//# sourceMappingURL=place.d.ts.map