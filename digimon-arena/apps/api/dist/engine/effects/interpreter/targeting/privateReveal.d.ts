import type { EffectContext } from "../../EffectContext.js";
import { type LooseCandidate } from "./loose.js";
import type { Target } from "@aegis/shared";
export declare function targetHasRequirement(target: Target): boolean;
/**
 * Reveal each chosen card that still sits in a private zone. Call it after the pick and before
 * the move into the private destination. `force` reveals regardless of the filter (LM-023 Q4025).
 */
export declare function revealPrivateRequirementPicks(ctx: EffectContext, target: Target, candidates: readonly LooseCandidate[], chosen: readonly string[], force?: boolean): void;
//# sourceMappingURL=privateReveal.d.ts.map