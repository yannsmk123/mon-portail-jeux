import type { EffectContext } from "../../EffectContext.js";
import { LooseCandidate } from "../targeting/loose.js";
import type { Cost, Permanent, Target, ZoneRef } from "@aegis/shared";
/**
 * Candidate pools and selection binding shared by the cost payers.
 */
/** CR 3-4-7-3/5: ordinary source-trash costs cannot choose or affect breeding. */
export declare function candidateTrashCostInstances(ctx: EffectContext, target: Target, zones: ZoneRef[]): LooseCandidate[];
export declare function placeCostHostCandidates(ctx: EffectContext, host: Target): Permanent[];
/**
 * Keep the selected permanents that satisfy the shared "different colors" rule. A
 * multicolor permanent contributes one assignable color, rather than occupying every
 * printed color (CR 4-24-2 / KB Q3048). The target resolver handles the board choice;
 * placement costs must revalidate its submitted ids before moving any permanent.
 */
export declare function distinctColorPermanentIds(ctx: EffectContext, permanentIds: readonly string[]): string[];
/**
 * A return-cost target with `topCardOnly` names a permanent's visible top card, not a loose
 * digivolution-card instance. A stack card must exist beneath that top card so the permanent can
 * remain in play after payment (BT13-107 Q2359/Q2360).
 */
export declare function permanentTopReturnCostCandidates(ctx: EffectContext, target: Target): Permanent[];
/** Snapshot one loose-card payment for a downstream relative/name filter in this resolution. */
export declare function bindLooseCostSelection(ctx: EffectContext, ref: string | undefined, candidates: readonly LooseCandidate[], chosen: readonly string[]): void;
/**
 * Conservative feasibility precheck for an action's cost, used to avoid prompting "you may…"
 * for an optional cost-bearing action the controller cannot actually perform, and (CR
 * §15-8-4-3-1) to refuse DECLARING an activation-type effect whose cost can't be paid. Returns
 * false ONLY when the cost is provably unpayable; unknown cost shapes return true so a payable
 * option is never hidden. Currently covers own-Digimon deletion, security-stack costs (BT15-003
 * "by trashing the top or bottom card of your security stack" with an empty stack),
 * `securityToHand`, `payMemory`, stacked-permanent visible-top return costs, and permanent
 * placement costs whose destination must differ from the selected source; extend as other
 * provable cases arise.
 */
/**
 * "By placing this card from the battle area face down under any of your [X] trait Tamers"
 * (ST23-15, ST24-15). The paid card is the SOURCE PERMANENT itself, not a loose card, so the
 * cost's `from: ["field"]` names the battle area rather than a hand/trash pool. KB Q6232 /
 * Q6194 confirm the placement — under a Tamer, at the bottom of the cards already there — is
 * how the clause is used, so the effect must be offered whenever the source is still in the
 * battle area and a legal host exists.
 */
export declare function isSelfFromFieldPlaceCost(cost: Cost): boolean;
/** Hosts a {@link isSelfFromFieldPlaceCost} payment may place its source permanent under. */
export declare function selfFromFieldPlaceHosts(ctx: EffectContext, cost: Cost): Permanent[];
//# sourceMappingURL=candidates.d.ts.map