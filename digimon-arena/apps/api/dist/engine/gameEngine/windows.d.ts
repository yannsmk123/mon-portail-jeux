import { EffectTiming, type CardInstance } from "@aegis/shared";
import type { CollectedEffect } from "../effects/collect.js";
import type { TriggerInfo } from "../effects/EffectContext.js";
import type { GameEngine } from "../GameEngine.js";
/**
 * Open (or transparently join) a "resolving-effect window" identifying ONE top-level
 * effect resolution for `activeWindowToken` (subsystem: delayed-and-rule-effects, KB
 * Q2814 / BT2-053). Only the OUTERMOST caller mints a fresh token — a call nested
 * inside an already-open window (e.g. `fireTimingForInstance` firing a played
 * permanent's own On Play from within another effect's still-resolving body)
 * transparently reuses the ambient token instead of opening a new one. This is what
 * lets a single effect that plays two same-named Digimon in one go (e.g. Keramon
 * playing 2 Diaboromon Tokens) dedupe an `oncePerTiming` watcher's fire across both
 * plays, while two SEPARATE top-level plays/effects still get distinct tokens and each
 * fires the watcher. Deliberately plain synchronous bookkeeping (not an async wrapper
 * around the caller's body) so it adds no extra microtask tick to the existing
 * `fireTiming`/`fireTimingForInstance` await chains — callers must pair engine with
 * {@link endResolvingWindow} in a `finally`.
 *
 * @returns Whether THIS call minted the token (pass to `endResolvingWindow`).
 */
export declare function beginResolvingWindow(engine: GameEngine): boolean;
/**
 * Run one resolution loop, marking that a pool-draining loop is on the stack while it does
 * (see {@link pendingPoolDrainDepth}).
 */
export declare function withPendingPoolDrain(engine: GameEngine, draining: boolean, body: () => Promise<void>): Promise<void>;
/** Close a window opened by `beginResolvingWindow`; a no-op for a non-outermost (nested) call. */
export declare function endResolvingWindow(engine: GameEngine, wasOutermost: boolean): void;
/**
 * Run a would-leave "instead" replacement body as its own effect resolution. What the body
 * triggers (the [On Play] of a Tamer it plays, and that play's watchers) only triggers here: it
 * activates together with the replaced leave's [On Deletion], and the controller orders them
 * (Q2934, Q2994, Q3021). A body reached inside an open window already parks those effects for
 * that window, so only the outermost call collects them, unless a rule check caused the leave:
 * its deletion reactions and watchers resolve in the rule check's own window, so the body's
 * effects join that window instead of waiting for the enclosing one.
 */
export declare function resolveLeaveReplacementBody<T>(engine: GameEngine, body: () => Promise<T>, options?: {
    asEffectBody?: boolean;
}): Promise<T>;
/** Hand the effects a leave replacement triggered to the window that resolves them. */
export declare function takeLeaveReplacementPending(engine: GameEngine): CollectedEffect[];
export declare function flushDeferredSecurityRemovalTriggers(engine: GameEngine): Promise<void>;
/** Fold completed effect-body security removals into the next derived-trigger pool. */
export declare function parkDeferredSecurityRemovalTriggers(engine: GameEngine, alreadyPending?: ReadonlySet<GameEngine["deferredSecurityRemovalTriggers"][number]>): void;
/**
 * Fold the reactions the ordering effect's body deferred, such as the watchers of a Digimon it
 * deleted before ordering the attack, into the attack's [When Attacking] pool. Both happened
 * during that one effect, so they trigger simultaneously and the turn player orders them
 * together (CR §15-4-3, KB Q2044, Q3399). Flushing them as their own window first would force
 * them ahead of the [When Attacking] effects.
 */
export declare function parkDeferredTimingWindowsForAttack(engine: GameEngine): void;
/**
 * Everything that must happen between two effects of one resolution loop, after the rule
 * sweep: drain the windows a resolving effect deferred (an [On Deletion] caused mid-body) and
 * the deferred security-removal reactions. Both were parked precisely because an effect was
 * running; between effects none is, and their triggers must activate BEFORE the effects that
 * were already pending (CR §15-4-5-2/3, KB Q3430).
 */
export declare function settleBetweenEffects(engine: GameEngine): Promise<void>;
/** Stage one completed body's deferred reactions alongside its other derived effects. */
export declare function collectDeferredTimingPending(engine: GameEngine): CollectedEffect[];
export declare function flushDeferredTimingWindows(engine: GameEngine): Promise<void>;
export declare function shouldDeferNestedTiming(engine: GameEngine): boolean;
export declare function collectNestedTimingEffects(engine: GameEngine, timing: EffectTiming, trigger: TriggerInfo, candidateInstances: readonly CardInstance[]): CollectedEffect[];
export declare function deferNestedTimingEffects(engine: GameEngine, timing: EffectTiming, trigger: TriggerInfo, candidateInstances: readonly CardInstance[]): void;
/**
 * Run a TRIGGERED effect body outside the continuous tier.
 *
 * A triggered, duration-scoped effect is never a continuous one (Comprehensive Rules
 * §15-8-2: persistent effects are the ones "constantly activated without being
 * triggered"), so nothing it records may carry the `continuous` tag. This holds even
 * when the body was reached FROM a recompute — a watcher discovered while the engine was
 * re-deriving statics (BT8-081's inherited Digi-Burst reaction) — and when a recompute
 * starts elsewhere while the body is mid-await.
 */
export declare function withTriggeredMutations<T>(engine: GameEngine, body: () => Promise<T>): Promise<T>;
/** Whether what is being recorded right here belongs to the continuous tier. */
export declare function inContinuousPass(engine: GameEngine): boolean;
//# sourceMappingURL=windows.d.ts.map