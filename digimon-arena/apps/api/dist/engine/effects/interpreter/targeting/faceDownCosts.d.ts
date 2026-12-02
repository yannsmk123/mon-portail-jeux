import { type CardInstance, type Cost, type Permanent } from "@aegis/shared";
import type { EffectContext } from "../../EffectContext.js";
/** Eligible cost stacks, with face-down cards ordered from the bottom (Q4785). */
export declare function bottomFaceDownCostStacks(ctx: EffectContext, cost: Cost): {
    host: Permanent;
    cards: CardInstance[];
}[];
//# sourceMappingURL=faceDownCosts.d.ts.map