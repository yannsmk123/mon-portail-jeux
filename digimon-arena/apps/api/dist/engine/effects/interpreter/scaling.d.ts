import type { EffectContext } from "../EffectContext.js";
import type { Filter, Scaling } from "@aegis/shared";
export declare function countMatching(ctx: EffectContext, filter: Filter): number;
/**
 * The multiplier a `for each/every` clause contributes: count the relevant pool
 * (cards / colors / security / trash / digivolution cards), divide by `per`, floor.
 * Returns 0 when nothing is counted (so "for each X" with no X does nothing).
 */
export declare function scaleFactor(ctx: EffectContext, scaling: Scaling): number;
//# sourceMappingURL=scaling.d.ts.map