import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * Pay a `compound` cost: several costs that must all be paid, as one question.
 */
export declare function payCompoundCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}, opts?: {
    deferSuspendTriggers?: boolean;
}): Promise<boolean>;
//# sourceMappingURL=compound.d.ts.map