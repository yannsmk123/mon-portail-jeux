import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * Pay a `return` cost: send cards or permanents back to hand, deck or egg deck.
 */
export declare function payReturnCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean>;
//# sourceMappingURL=return.d.ts.map