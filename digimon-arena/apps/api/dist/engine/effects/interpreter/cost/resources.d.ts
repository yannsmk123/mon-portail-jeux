import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * Pay memory.
 */
export declare function payMemoryCost(ctx: EffectContext, cost: Cost): Promise<boolean>;
/**
 * Pay by revealing cards.
 */
export declare function payRevealCost(ctx: EffectContext, cost: Cost): Promise<boolean>;
//# sourceMappingURL=resources.d.ts.map