import type { EffectContext } from "../../EffectContext.js";
import { type LooseCandidate } from "../targeting/loose.js";
/** Read-only upper bound from material assignments the effect-play picker can actually offer. */
export declare function availableEffectPlayDigiXrosReduction(ctx: EffectContext, playedCard: LooseCandidate, options?: {
    allowsTrash?: boolean;
    ruleTrashMaterials?: readonly LooseCandidate[];
    reservedInstanceIds?: readonly string[];
}): number;
//# sourceMappingURL=effectPlayDigiXrosAvailability.d.ts.map