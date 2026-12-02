import type { Effect } from "../Effect.js";
import type { EffectContext } from "../EffectContext.js";
import type { BuilderOptions } from "../builders.js";
import { EffectTiming } from "@aegis/shared";
import type { CardEffect } from "@aegis/shared";
/**
 * Every EffectTiming window an effect contributes at. Usually one (timingForTrigger),
 * but a `[Main]` effect has TWO homes, reconciling the IR with the engine's two
 * distinct main windows:
 *   - {@link EffectTiming.OnUseOption} — an Option's [Main] body, fired by play-card
 *     when the Option resolves from hand.
 *   - {@link EffectTiming.OnDeclaration} — a player-activated [Main] ability on a
 *     permanent, reached via the `activateEffect` verb (ACTIVATE_TIMING). The IR files
 *     every `[Main]` under one trigger, so without also exposing it here a permanent's
 *     activated [Main] ability would be unreachable (the verb queries OnDeclaration).
 * The kernel/verb placement guards keep each correct: play-card only fires OnUseOption
 * for the resolving Option, and activateEffect only reaches a controlled source.
 *
 * The OnDeclaration co-home must NOT be given to an Option's ON-PLAY BODY — its first [Main]
 * clause, the one play-card fires via OnUseOption. Exposing that at OnDeclaration too would make
 * an Option that places itself as a battle-area permanent (the whole option-permanent family)
 * re-activate its play effect on the permanent. A LATER [Main] clause on an option permanent IS a
 * genuine activated ability (e.g. P-103/P-104's "trash self, then digivolve") and keeps the
 * co-home; a ＜Delay＞ clause is keyworded and already routes to OnDeclaration via timingForTrigger.
 * `isOptionPlayBody` (computed by irCardModule, which tracks the first plain [Main]) flags the one
 * clause to restrict.
 */
export declare function timingsForTrigger(effect: CardEffect, isOptionPlayBody: boolean): EffectTiming[];
/** Pick the timing builder that matches an IR trigger. */
export declare function builderForTrigger(effect: CardEffect): (opts: BuilderOptions) => Effect;
/**
 * Mark every top-level SubTrigger/Replacement action of a continuous-window ＜Delay＞ effect
 * (CAP-E14 fix, comprehensive rules §16-17) with an INTRINSIC delay gate: "while this card is
 * in the battle area, by trashing it, the effect activates" applies regardless of whether the
 * arming condition is a reactive event (`[All Turns] When X, ＜Delay＞`) rather than a player-
 * declared `[Main]` window — the OnDeclaration branch above already covers the latter. Skips
 * any action that already opts into the separate GainKeyword-armed model
 * (`requiresDelayArmed`, e.g. BT17-097's dynamically-granted Delay) — that model's grant/consume
 * gate is a deliberate, distinct encoding and is left untouched. `delayArmedIntrinsic` is a
 * synthesized marker read by `runSubTrigger`/`runReplacement`, not part of the compiled IR.
 */
export declare function withIntrinsicDelayGate(effect: CardEffect): CardEffect;
/**
 * Carry a continuous effect's printed turn window onto the watcher it installs. The watcher
 * outlives the resolution that armed it, so without this a `[Your Turn]` clause's watcher would
 * keep firing on the opponent's turn (EX11-004's inherited draw).
 */
export declare function withSubTriggerTurnScope(effect: CardEffect): CardEffect;
/** Carry a continuous effect's printed frequency onto the watcher that actually fires. */
export declare function withSubTriggerFrequency(effect: CardEffect, effectKey: string): CardEffect;
/**
 * A continuous effect that reads a live keyword depends on keyword-provider effects from the
 * same board. This includes `selfHasKeyword` conditions and TargetFilter keyword clauses such
 * as Craniamon's "all of your Digimon with Blocker" restriction. Providers must resolve at
 * priority 0 and these consumers at priority 1, otherwise board enumeration order can make a
 * conferred/inherited keyword invisible for the whole continuous pass.
 */
export declare function readsSelfKeyword(value: unknown): boolean;
/**
 * Blanket or source-kind effect immunity must exist before opponent continuous effects resolve
 * their targets. Otherwise a board enumerated source-first can install an aura restriction before
 * the recipient's later static immunity is visible, making continuous results depend on seat/card
 * order (EX11-011 Q5799). Run these providers one tier before ordinary continuous effects.
 */
export declare function providesEffectImmunity(value: unknown): boolean;
/**
 * (`(!yourTurn || IsOwnerTurn) && (!opponentTurn || IsOpponentTurn)`). A `[Your Turn]` /
 * StartOf-Your / EndOf-Your effect may fire only while its owner is the turn player; the
 * `[Opponent's Turn]` variants only on the opponent's turn. AllTurns / Static / Rule have no
 * turn gate. The IR carries the owner in the trigger string but emits no `isYourTurn`
 * condition, so the gate is derived here (and routed through the builder's `when`, ANDed
 * into `canTrigger`) rather than read from a `when` clause.
 */
export declare function turnOwnerGuard(trigger: CardEffect["trigger"]): ((ctx: EffectContext) => boolean) | undefined;
export declare function runEffect(ctx: EffectContext, effect: CardEffect): Promise<void>;
/**
 * How the caller is asking. A mandatory triggered effect still triggers when its only
 * board-targeted action currently finds nothing (CR §15-4-2, and the ＜Alliance＞ precedent in
 * `GameEngine`): it takes its place in the ordered set and fizzles at resolution if it is
 * still targetless. Triggered evolutions likewise stay in the ordering choice without a
 * destination yet; their optional action checks live candidates when it resolves. A manual
 * `[Main]` declaration keeps its destination gate. Cost and condition gates still apply.
 */
export interface ActivationGateOptions {
    readonly collectsMandatoryTrigger?: boolean;
    readonly collectsTriggeredEffect?: boolean;
}
export declare function canActivateEffect(ctx: EffectContext, effect: Pick<CardEffect, "condition" | "cost" | "actions">, options?: ActivationGateOptions): boolean;
//# sourceMappingURL=effect.d.ts.map