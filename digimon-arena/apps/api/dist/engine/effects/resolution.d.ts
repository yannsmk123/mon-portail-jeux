import { EffectTiming, type CardInstance, type Seat } from "@aegis/shared";
import { gatherTriggeredEffects, type EffectEnvironment } from "./context.js";
import type { CollectedEffect } from "./collect.js";
import { type ResolutionEnv } from "./stack.js";
/**
 * Composition root for the effect stack (subsystem: effect-stack-resolution): bind
 * the pure resolver loop in stack.ts to the effect-framework's collection chain
 * (`gatherTriggeredEffects`, context.ts) and the engine's authoritative state, then
 * run a timing window.
 *
 * This is the single seam `GameEngine.fireTiming` delegates to via `runTiming`. — not inside the pure loop and not
 * inside the engine — lets the resolver stay unit-testable with fakes while the
 * engine wires production dependencies in one call.
 *
 * The source `GetSkillInfos` (documented behavior) walks a fixed set of zones for
 * candidate effects: each player's field permanents, hand, trash, and face-up
 * security, for BOTH players (turn order applied later). The engine supplies that
 * candidate list via `listCandidateInstances` so this module does not encode
 * GameState's zone layout; the framework's `gatherTriggeredEffects` applies the
 * kernel `canTrigger` + per-turn-limit filter.
 */
/** The engine-side dependencies the resolver composition needs beyond the framework env. */
export interface ResolutionDeps {
    registerPendingEffects?: ResolutionEnv["registerPendingEffects"];
    /** Active player (turn-player-first ordering). Usually `state.turnSeat`. */
    turnSeat: Seat;
    /**
     * The card instances that could contribute an effect at a timing — the union of
     * the zones documented behavior `GetSkillInfos` scans (field permanents + hand +
     * trash + face-up security, both players). Re-invoked on every collection pass so
     * effects on cards that entered a zone DURING resolution are seen. The canonical
     * implementation (`GameEngine.listCandidateInstances` /
     * `collectPermanentInstances`) also surfaces each permanent's digivolution-stack
     * and linked cards.
     */
    listCandidateInstances: () => readonly CardInstance[];
    /**
     * State-based-action sweep run after each resolution (documented behavior
     * `RuleProcess`). Owned by delayed-and-rule-effects / security-and-win-check; the
     * resolver only needs the seam. A no-op is acceptable until those land.
     */
    ruleProcess: () => Promise<void>;
    /** Has the match ended? (`state.gameOver`). */
    isGameOver: () => boolean;
    /** Controller prompts the resolver issues between effects (createResolverDecisions). */
    chooseOrder: ResolutionEnv["chooseOrder"];
    askOptional: ResolutionEnv["askOptional"];
    /** Observability seam: a triggered effect finished resolving (see ResolutionEnv.onResolved). */
    onResolved?: ResolutionEnv["onResolved"];
    /** Observability seam: a triggered effect is about to resolve (see ResolutionEnv.onResolving). */
    onResolving?: ResolutionEnv["onResolving"];
    onLapsed?: ResolutionEnv["onLapsed"];
    onActivating?: ResolutionEnv["onActivating"];
    onWithoutLegalOutcome?: ResolutionEnv["onWithoutLegalOutcome"];
    /** Drain the engine's deferred queues between effects (see ResolutionEnv.betweenEffects). */
    betweenEffects?: ResolutionEnv["betweenEffects"];
    /**
     * SubTrigger watchers that fired off the SAME event as this window, presented as ordinary
     * collected effects (GameEngine.withPendingSubTriggers). One digivolution triggers the
     * evolving card's own `[When Digivolving]` AND every "when your Digimon digivolves" watcher on
     * the board; those are simultaneous triggers of one event, and one player orders ALL of their
     * own in a single prompt (CR §15-4) — which is only possible if they reach the resolver as one
     * pool instead of as two sequential passes. The reference implementation has no second bus at
     * all: every triggered effect lands in the one `StackedSkillInfos` list.
     *
     * Re-queried each collection pass like the printed effects, so a watcher whose condition
     * lapsed drops out and a resolved one does not come back. Absent => the window carries none.
     */
    collectPending?: () => CollectedEffect[];
}
/**
 * The granted effects that existed when the environment's triggering event occurred. An
 * ability acquired while its timing window is already resolving did not exist then and
 * cannot trigger retroactively (BT10-011 Q1940); one granted to a card that has since left
 * the field still triggered from that event (BT12-105 Q2241).
 */
export declare function eventGrantSnapshot(env: EffectEnvironment, listCandidateInstances?: () => readonly CardInstance[]): NonNullable<Parameters<typeof gatherTriggeredEffects>[3]>;
/**
 * Assemble a {@link ResolutionEnv} from the framework {@link EffectEnvironment}
 * (state + fx + ask + tracker) and the engine {@link ResolutionDeps}. `collect`
 * delegates straight to `gatherTriggeredEffects` with a FRESHLY listed candidate
 * set each pass; `makeContext` reuses the framework's EffectContext factory bound to
 * the same state/fx/ask the env carries.
 */
export declare function buildResolutionEnv(env: EffectEnvironment, deps: ResolutionDeps, grantSnapshot?: ReturnType<typeof eventGrantSnapshot>): ResolutionEnv;
/**
 * Build the env and resolve a timing window in one call — the exact body
 * `GameEngine.fireTiming` should adopt once it constructs an EffectEnvironment
 * (state + createPrimitives + createDecisionApi + a per-turn UseTracker) and a
 * ResolutionDeps (createResolverDecisions + candidate-zone enumeration + the rule
 * sweep). Until then `fireTiming` stays a documented no-op.
 */
export declare function runTiming(timing: EffectTiming, env: EffectEnvironment, deps: ResolutionDeps): Promise<void>;
//# sourceMappingURL=resolution.d.ts.map