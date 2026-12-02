import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * A `place` cost with an explicit `destination` — `undefined` when the cost has
 * none, so the caller falls through to the default place-under.
 */
export declare function payRoutedPlaceCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean | undefined>;
//# sourceMappingURL=placeRouted.d.ts.map