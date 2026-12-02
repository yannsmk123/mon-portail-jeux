import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * "By trashing N of this Digimon's digivolution cards" — `undefined` when the
 * cost is not a stack-card trash, so the caller keeps looking.
 */
export declare function payTrashStackCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean | undefined>;
//# sourceMappingURL=trashStack.d.ts.map