import type { EffectContext } from "../../EffectContext.js";
import type { Action } from "@aegis/shared";
export declare function runDnaDigivolve(ctx: EffectContext, action: Extract<Action, {
    kind: "DnaDigivolve";
}>): Promise<void>;
/**
 * Synchronous availability gate for a triggered optional DNA action. It deliberately
 * runs before `orderTriggers`, so an inherited end-of-turn effect cannot ask the
 * player to confirm/select materials when no DNA result exists in hand (ST10-04).
 * Full material-requirement validation remains authoritative in `runDnaDigivolve`;
 * this preflight only proves that every declared material slot and a result candidate
 * exist without opening any decisions.
 */
export declare function canAttemptDnaDigivolve(ctx: EffectContext, action: Extract<Action, {
    kind: "DnaDigivolve";
}>): boolean;
/**
 * PlayPerLevel (BT20-098 Apparition Legion).
 *
 * 1. Pay cost: the controller selects Digimon from `cost.target` (opponent's trash) whose
 *    printed levels sum to EXACTLY `cost.target.totalLevels`. Returns them to the bottom of deck.
 * 2. For each returned card at level L, play 1 card matching `playFilter` at level L from the
 *    controller's trash without paying its cost.
 * 3. Write the set of newly-played permanentIds under `bindResultAs` so downstream GainKeyword
 *    actions can reference them via `filter.boundRef`.
 *
 * The level-sum selection is done greedily by the engine (server-authoritative); the optional flag
 * on the action means the whole sequence may be declined at step 1.
 */
export declare function runPlayPerLevel(ctx: EffectContext, action: Extract<Action, {
    kind: "PlayPerLevel";
}>): Promise<void>;
/**
 * App Fusion (the Appmon mechanic). `source` resolves to the fusing battle-area Digimon
 * ("1 of your Digimon"); `into` filters the fusion-result card; `from` is its zone (trash for
 * BT24-087, hand for BT25-089). For the chosen fusing permanent, the candidate result cards
 * are those that (a) match `into` AND (b) the permanent legally satisfies their
 * `appFusionRequirement`. The fusion plays the result
 * on top, carrying the source's stack underneath, paying the target's app-fusion cost.
 */
export declare function runAppFuse(ctx: EffectContext, action: Extract<Action, {
    kind: "AppFuse";
}>): Promise<void>;
//# sourceMappingURL=dna.d.ts.map