import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
export declare function payCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}, opts?: {
    deferSuspendTriggers?: boolean;
}): Promise<boolean>;
export declare function payOneCostOption(ctx: EffectContext, costs: readonly Cost[], out?: {
    paidCount: number;
}): Promise<boolean>;
//# sourceMappingURL=pay.d.ts.map