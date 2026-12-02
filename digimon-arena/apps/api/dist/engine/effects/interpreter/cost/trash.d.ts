import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * Pay a `trash` cost. Each branch below is one zone the printed cost can name;
 * the order is the detection order, ending in the permanent-target fallback.
 */
export declare function payTrashCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean>;
//# sourceMappingURL=trash.d.ts.map