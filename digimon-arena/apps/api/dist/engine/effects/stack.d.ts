import type { RuntimeCallbackRegistry } from "#api/engine/snapshot/RuntimeCallbackRegistry";
import type { TimingWindowResume } from "#api/engine/effects/resolution/TimingWindowResume";
import type { TimingWindowRuntime } from "#api/engine/effects/resolution/TimingWindowRuntime";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
import { EffectTiming } from "@aegis/shared";
import type { Seat } from "@aegis/shared";
import type { CardSource } from "./CardSource.js";
import type { EffectContext } from "./EffectContext.js";
import type { CollectedEffect } from "./collect.js";
import { UseTracker } from "./kernel.js";
import { ResolutionPlan } from "../decisions/resolutionPlan.js";
/** One effect paired with the source that produced it (collection output). */
export type { CollectedEffect } from "./collect.js";
/**
 * Hard cap on resolution passes for one timing window (one pass == one effect
 * resolved or one all-optional group declined). Far above any real chain depth; it
 * exists only to convert a buggy never-terminating effect into a thrown error
 * instead of a hung match.
 */
export declare const MAX_RESOLUTION_PASSES = 1000;
/**
 * How many times the resolver will try to STOP a detected loop (Comprehensive Rules §18-3-3)
 * before falling back to §18-3-2's draw. Each attempt grants a fresh `MAX_RESOLUTION_PASSES`
 * budget, so a loop whose optional links keep being replaced by fresh ones still terminates.
 */
export declare const MAX_LOOP_STOP_ATTEMPTS = 3;
/**
 * Order collected effects so the turn player's effects resolve before the
 * opponent's (rulebook: simultaneous triggers resolve turn-player-first). Stable
 * within each side, so same-side ordering is preserved until the controller is
 * asked to reorder their own. Mirrors `ActivateMultipleSkills` splitting the
 * triggered list into `TurnPlayerSkillInfos` then `NonTurnPlayerSkillInfos` and
 * resolving the turn player's bucket first.
 */
export declare function orderTurnPlayerFirst(collected: readonly CollectedEffect[], turnSeat: Seat): CollectedEffect[];
/**
 * The seat that gets to order this entry among the simultaneous ones: its controller, unless
 * the entry is pending processing that carries an explicit {@link CollectedEffect.orderingSeat}.
 */
export declare function orderingSeatOf(collected: CollectedEffect): Seat;
/**
 * The environment the resolver runs against. It is deliberately decoupled from the
 * concrete engine so the loop is pure and unit-testable: the engine supplies these
 * functions (bound to authoritative GameState via the effect-framework's
 * `gatherTriggeredEffects` + `createEffectContext`), and tests supply fakes.
 */
export interface ResolutionEnv {
    runtimeCallbacks?: RuntimeCallbackRegistry;
    runtimeObjects?: RuntimeObjectRegistry;
    onTimingWindowCreated?: (window: TimingWindowRuntime) => void;
    registerPendingEffects?: (read: () => readonly CollectedEffect[]) => () => void;
    /** The active player; used for turn-player-first ordering. */
    readonly turnSeat: Seat;
    /** Per-turn use ledger (maxPerTurn accounting). Engine-owned; reset each turn. */
    readonly tracker: UseTracker;
    /**
     * Collect the effects that TRIGGER at `timing` right now (kernel `canTrigger`
     * already applied), each paired with its source. The framework half
     * (`gatherTriggeredEffects`). Re-invoked after every resolution to pick up
     * effects newly triggered during resolution.
     */
    collect(timing: EffectTiming): CollectedEffect[];
    /** Bind the runtime EffectContext for a collected effect (trigger data + game + fx + ask). */
    makeContext(collected: CollectedEffect): EffectContext;
    /**
     * State-based-action sweep run after each resolution (and once up front). The TS
     * analogue of documented behavior `RuleProcess` (trash DP-0 Digimon, discard
     * non-Digimon from breeding, link-condition checks, loss resolution, ...). The
     * deep rule set is owned by other subsystems; the resolver only needs the seam so
     * ordering and re-scan match the source. Returns when state is quiet.
     */
    ruleProcess(): Promise<void>;
    /** Has the match ended? When true the resolver stops immediately (source `endGame` guard). */
    isGameOver(): boolean;
    /**
     * Resolve the match to a draw and stop. Comprehensive Rules §18-3-2: "If an infinite
     * loop occurs and neither player has the ability to stop it, that game ends in a
     * draw." Called instead of throwing when the pass cap below is exceeded, wired to
     * `WinCheck.declareDraw`. Optional so a `ResolutionEnv` that doesn't supply it (e.g.
     * an older/test caller) keeps today's throw-on-overflow behavior — still a real
     * safety net against a genuinely buggy card effect, just not the rules-correct
     * terminal outcome.
     */
    declareDraw?(): Promise<void>;
    /**
     * Ask the controller which simultaneously-activatable effect to resolve next,
     * returning its index into `active`. Called only when multiple effects share the
     * controller's activation window; a lone effect has no ordering decision. Return
     * `null` to decline resolving the remaining effects — only honored when every
     * remaining effect is optional (source
     * `CanNoSelect = active.All(s => s.CardEffect.IsSkippable(...))`).
     * `plan` holds the controller's resolution plan for this window; a prompt it already
     * answers is skipped. `waiting` lists the controller's older pending effects, which only
     * resolve after this group (§15-4-5-2/3); the prompt shows them but never offers them.
     */
    chooseOrder(seat: Seat, active: readonly CollectedEffect[], timing: EffectTiming, plan?: ResolutionPlan, waiting?: readonly CollectedEffect[]): Promise<number | null>;
    /**
     * Ask the controller whether to use an optional effect (source
     * `Activate_Optional` -> `OptionalSkill.SelectOptional`). Called only for effects
     * whose `optional` flag is set. Returns true to resolve it, false to skip. A preset in
     * `plan` answers without asking.
     */
    askOptional(seat: Seat, collected: CollectedEffect, plan?: ResolutionPlan): Promise<boolean>;
    /**
     * Settle everything the effect that just resolved left pending, BEFORE the next one is
     * offered. The reference implementation runs `RuleProcess()` and then re-enters
     * `TriggeredSkillProcess()` after every single activation, so a trigger DERIVED from the
     * effect that just resolved activates ahead of the effects that were already pending
     * (Comprehensive Rules §15-4-5-2/3). In this engine the derived ones that reach the next
     * `collect` pass on their own are already handled by the re-collect; this hook covers the
     * queues the engine parks instead — a deletion window deferred out of a resolving effect and
     * the deferred security-removal reactions. Wired only for the OUTERMOST resolution loop: at a
     * nested one the effect that armed those queues is still mid-body, which is exactly what the
     * deferral protects (KB Q1430/Q1432).
     *
     * Optional: an env without it keeps the queues parked until its caller drains them.
     */
    betweenEffects?: () => Promise<void>;
    /**
     * Notify that a triggered effect finished resolving (body ran; declined optionals do
     * NOT fire this). Optional observability seam used by the engine to surface a
     * transient "what just resolved" overlay; the pure resolver never depends on it.
     */
    onResolved?(timing: EffectTiming, collected: CollectedEffect): void;
    /**
     * Notify that a triggered effect is about to resolve — before its optional
     * prompt and before any decision its body opens. Optional observability seam
     * used by the engine to announce the effect ahead of the wait it may cause.
     */
    onResolving?(timing: EffectTiming, collected: CollectedEffect): void;
    onLapsed?(timing: EffectTiming, collected: CollectedEffect): void;
    /** Public narration starts only once the resolving clause accepts its processing. */
    onActivating?(timing: EffectTiming, collected: CollectedEffect): void;
    /**
     * The window closed with this effect still pending but never offered, because it had no
     * legal outcome (`Effect.lacksLegalOutcome`). Called once per pending activation.
     */
    onWithoutLegalOutcome?(timing: EffectTiming, collected: CollectedEffect): void;
}
/**
 * What the effect's source card currently IS on the board: which permanent holds it, and in
 * what role — top card, digivolution card, or linked card. `undefined` when the card sits on
 * no permanent at all (hand, trash, security, a resolving Option).
 *
 * Comprehensive Rules §15-4-4-3: a card with a pending effect that becomes a new card before
 * the effect activates can no longer activate it. A card can become a new card WITHOUT leaving
 * the battle area, and those cases are invisible to a residency check — `isOnBattleArea()` is
 * true for a top card, a digivolution card, and a linked card alike:
 *
 *  - Digivolving on top of the source turns the top card into a digivolution card. Q2738
 *    (BT17-012): resolve the [When Attacking] effect and digivolve, and the ＜Raid＞ effect that
 *    triggered alongside it "can no longer be activated". Q2769 (BT17-023) says the same for
 *    that card's two [When Attacking] effects.
 *  - Being placed under, or played out of, a different permanent moves the card to another
 *    permanent while the role may not change at all. Q2805 (BT17-050): once the card with the
 *    pending [All Turns] inherited effect is played, that effect can no longer be activated.
 *
 * Role is deliberately keyed on what the card is to its permanent rather than on stack contents:
 * a digivolution card whose host digivolves again is still the same digivolution card of the
 * same permanent, so an inherited effect survives its own stack growing.
 */
export declare function permanentIdentityOf(source: CardSource): string | undefined;
/**
 * Resolve every effect that fires at `timing`, including effects that trigger during
 * resolution.
 *
 * Faithful port of `the engine.TriggeredSkillProcess` ->
 * `MultipleSkills.ActivateMultipleSkills`: collect the triggered effects, resolve
 * the turn player's before the opponent's, and after EACH single resolution run the
 * rule sweep and RE-COLLECT across both players (the source `TriggeredSkillProcess`
 * re-entry) so effects triggered during resolution — either player's — are folded in
 * and still ordered turn-player-first.
 *
 * Implemented as one fixpoint loop rather than two sequential buckets precisely so a
 * cross-player re-trigger (e.g. the turn player's effect triggers an opponent's) is
 * not missed: every pass re-derives the full activatable set, re-orders it, and
 * resolves the frontmost effect.
 */
export declare function resolveTiming(timing: EffectTiming, env: ResolutionEnv, resume?: TimingWindowResume): Promise<void>;
//# sourceMappingURL=stack.d.ts.map