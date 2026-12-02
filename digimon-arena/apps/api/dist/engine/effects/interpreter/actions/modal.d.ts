import type { EffectContext } from "../../EffectContext.js";
import { type Action } from "@aegis/shared";
/**
 * Whether any option of a modal can currently be attempted. A modal whose every option is
 * un-attemptable is an unactivatable effect: its activation cost must not be charged for a
 * guaranteed no-op (BT17-050 Q2803).
 */
export declare function modalHasAvailableOption(ctx: EffectContext, action: Extract<Action, {
    kind: "Modal";
}>): boolean;
/** Collapse a compiler-style Play/Use split into the card selection the printed effect describes. */
export declare function mergedPlayOrUseAction(modal: Extract<Action, {
    kind: "Modal";
}>): Extract<Action, {
    kind: "PlayWithoutCost";
}> | undefined;
/**
 * The printed bullet of each option, indexed like `action.options`, when exactly one clause of
 * the resolving text prints one bullet per option. Anything less certain returns undefined, and
 * the choice keeps the engine's labels rather than risk showing a bullet on the wrong option.
 */
export declare function modalOptionClauses(ctx: EffectContext, action: Extract<Action, {
    kind: "Modal";
}>): readonly string[] | undefined;
/** The engine's label for the decline entry of a combined optional-modal prompt. */
export declare const DECLINE_MODAL_CHOICE_LABEL = "Don't use";
/**
 * The options an optional "choose 1" modal offers in ONE prompt together with a decline entry,
 * instead of a "use this effect?" question followed by the option choice. Undefined when the
 * modal is not that shape or fewer than two options are available: a single available option
 * keeps the yes/no prompt, whose "yes" already names the only thing that can happen.
 */
export declare function declinableModalChoices(ctx: EffectContext, action: Extract<Action, {
    kind: "Modal";
}>): {
    optionIndices: number[];
    labels: string[];
    choiceClauses?: string[];
} | undefined;
/** "Activate N of the effects below" — ask the controller which option(s), run them. */
export declare function runModal(ctx: EffectContext, action: Extract<Action, {
    kind: "Modal";
}>): Promise<boolean>;
//# sourceMappingURL=modal.d.ts.map