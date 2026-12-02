import type { EffectContext } from "../../EffectContext.js";
import type { Action } from "@aegis/shared";
/**
 * Activate a NAMED other card's [On Play]/[When Digivolving] effect (BT23-060 / BT24-102 /
 * EX8-054). Server-authoritative: the engine enumerates the eligible foreign cards, prompts
 * the controller to pick one (and, when the chosen card has more than one borrowable
 * effect, which effect), then runs the borrowed effect(s) under the ACTIVATING card's
 * control/timing. `ctx.source` stays this card when the printed text transfers the effect
 * ("as an effect of this Digimon") or the lender is a security/stack card; a battle-area
 * lender otherwise remains the effect's source (see the ownership note in the body).
 * Controller-relative targets ("your opponent's Digimon") resolve from the same owner
 * either way (source `selectedEffect.SetIsDigimonEffect(true)` + the activating card's
 * hashtable). The client never supplies the effect body; it only chooses among the
 * engine-resolved candidates (threat T-04-14).
 */
export declare function runActivateForeignEffect(ctx: EffectContext, action: Extract<Action, {
    kind: "ActivateForeignEffect";
}>, lenderPermanentIds?: readonly string[]): Promise<void>;
export declare function runActivateEffect(ctx: EffectContext, action: Extract<Action, {
    kind: "ActivateEffect";
}>): Promise<void>;
export declare function canAttemptUseOptionWithoutCost(ctx: EffectContext, action: Extract<Action, {
    kind: "UseOptionWithoutCost";
}>): Promise<boolean>;
export declare function runUseOptionWithoutCost(ctx: EffectContext, action: Extract<Action, {
    kind: "UseOptionWithoutCost";
}>): Promise<void>;
/**
 * "Activate this card's [Main] effect" — run the source card's own [Main]-timing
 * effect from the current (non-main) context (the common [Security] "activate this
 * card's [Main] effect" form). Looks up the compiled record and runs every Main
 * effect's actions through the interpreter. A loud gap when the card has no compiled
 * [Main] effect (so a silent no-op cannot hide a missing main ability).
 */
export declare function runActivateMain(ctx: EffectContext): Promise<void>;
//# sourceMappingURL=borrowed.d.ts.map