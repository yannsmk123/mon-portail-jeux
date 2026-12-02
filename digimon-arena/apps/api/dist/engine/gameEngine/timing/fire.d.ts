import { EffectTiming, Permanent, type CardInstance } from "@aegis/shared";
import type { CollectedEffect } from "../../effects/collect.js";
import type { TriggerInfo } from "../../effects/EffectContext.js";
import type { GameEngine } from "../../GameEngine.js";
export declare function fireTiming(engine: GameEngine, timing: EffectTiming, trigger?: TriggerInfo, transientCandidates?: readonly CardInstance[]): Promise<void>;
export declare function runTimingWindow(engine: GameEngine, timing: EffectTiming, trigger: TriggerInfo, transientCandidates?: readonly CardInstance[], extraPending?: readonly CollectedEffect[]): Promise<void>;
/**
 * Resolve one timing window, past the deferral gates {@link fireTiming} applies. The
 * pooled rule-check window calls engine directly: at that point the fixpoint has converged
 * and no card body is on the stack, so there is nothing left to defer behind.
 */
/**
 * Resolve the nested pending pool for an effect-directed attack whose ordering body is a
 * watcher rather than a timing window, so nothing else would drain it before Counter Timing
 * and the security check (§11-1). The pool is the ONLY source here — candidate instances are
 * narrowed to none — so engine drains what the attack and its ordering body already triggered
 * rather than re-opening a [When Attacking] window of its own.
 */
/** Resolve a derived batch without recollecting an unrelated printed timing. */
export declare function runPendingTimingWindow(engine: GameEngine, pending: readonly CollectedEffect[]): Promise<void>;
export declare function drainPendingAttackTriggers(engine: GameEngine): Promise<void>;
/**
 * Drain entry effects parked by cards an Option played, after that Option finishes routing.
 * Arts Digivolve belongs to the Option's post-use overwrite step, so this boundary must occur
 * after it; normal pending-source residency then drops an On Play source buried by the Arts
 * evolution while retaining the evolution bonus draw.
 */
export declare function drainPendingOptionEntryTriggers(engine: GameEngine, extraPending?: readonly CollectedEffect[]): Promise<void>;
/**
 * Drain what a directly activated [Main] body triggered once that body has finished
 * (CR §15-4-4): a card trashed as its Digi-Burst cost activates only now (KB Q1155).
 */
export declare function drainActivatedMainTriggers(engine: GameEngine, extraPending?: readonly CollectedEffect[]): Promise<void>;
/** Counter reactions settle after the body and before combat continues (CR §15-4-4). */
export declare function drainActivatedCounterTriggers(engine: GameEngine, extraPending?: readonly CollectedEffect[]): Promise<void>;
/**
 * Fire a timing window scoped to one source instance (subsystem:
 * effect-stack-resolution). The play-card verb fires On Play for a newly placed
 * permanent and the option activation for an Option card; only the played card's
 * effects should fire at that window (the rest of the board is not triggering on
 * its own play here), so the candidate set is narrowed to that single instance.
 *
 * `trigger` is carried into the window's `ctx.trigger` (e.g. `enteredByEffect` for an
 * effect-driven play/digivolve — see {@link fireEnteredByEffectTiming}). Each window's
 * environment carries its OWN trigger payload (no shared engine field), so firing NESTED
 * inside an outer effect's resolution — or interleaved with a concurrent one — can never
 * strip or clobber another window's trigger.
 */
export declare function fireTimingForInstance(engine: GameEngine, timing: EffectTiming, sourceInstanceId: string, trigger?: TriggerInfo, extraPending?: readonly CollectedEffect[]): Promise<void>;
/**
 * Fire `timing` scoped to a single permanent (its top card plus its digivolution-stack
 * and linked cards). The [When Digivolving] / [When Attacking] windows are the
 * permanent's OWN timing — they must NOT collect the same timing from OTHER permanents
 * on the board. Cross-permanent reactions ("when one of your Digimon digivolves")
 * go through `fireSubTrigger` watchers, not engine window.
 */
export declare function fireTimingForPermanent(engine: GameEngine, timing: EffectTiming, permanent: Permanent, trigger?: TriggerInfo, extraPending?: readonly CollectedEffect[], options?: {
    continuousEffectsCurrent?: boolean;
}): Promise<void>;
//# sourceMappingURL=fire.d.ts.map