import { Permanent, type CardInstance } from "@aegis/shared";
import type { CollectedEffect } from "../effects/collect.js";
import { type PooledRuleDeletion } from "./ruleDeletions.js";
import type { GameEngine } from "../GameEngine.js";
/**
 * Defensive pass cap for the rule fixpoint, mirroring the resolver's
 * `MAX_RESOLUTION_PASSES`. Each pass strictly removes at least one permanent (a deleted
 * card cannot re-enter the same condition), so termination is structural; the cap only
 * guards against an unforeseen non-decreasing pass (a crafted board hanging the server —
 * RESEARCH Pitfall 3 / threat T-02-03).
 *
 * A holder rather than a bare const: ch18-other-information lowers the cap to 0 so the
 * §18-3-2 draw branch is reached deterministically instead of by building 1000 real passes.
 */
export declare const rulePassCap: {
    max: number;
};
/**
 * The state-based-action sweep: a faithful port of `the engine.RuleProcess`'s
 * `while (DoRuleProcess()) { ... }` fixpoint. Each pass runs the sub-processes below,
 * cited by Comprehensive Rules §17-1-3 subsection (the local KB `comprehensive.md`
 * chunk verified against `node tools/kb/query.mjs rules "rule check"`):
 *
 *   - §17-1-3-2-3 (trash):  a non-Digimon/non-DigiEgg card in the breeding slot.
 *   - §17-1-3-2-4 (trash):  a permanent whose TOP card is face-down.
 *   - §17-1-3-2-5 (trash):  linked cards beyond a Digimon's effective link limit.
 *   - §17-1-3-2-6/§17-1-3-2-7 (trash): a linked card whose own compiled `linkRequirement`
 *     (names/traits) the live host no longer satisfies.
 *   - §17-1-3-2-2 (trash): an Option-kind battle-area permanent NOT placed there by an
 *     effect (`Permanent.placedByEffect`, packages/shared — set by the one path that
 *     creates an Option permanent, `placeOptionAsPermanent` in effects/primitives.ts).
 *
 * plus the EndGame loss-flag resolution (Ch.18, run first each pass, mirroring the
 * source `AutoProcessCheck` ordering). Deliberately NOT implemented: "Battle as Tamer"
 * (no such rule located in Chapter 17 or elsewhere).
 *
 * All deletion routes through the existing `deletePermanent` primitive with cause
 * `byRule`, keeping OnDeletion + leave-prevention (and the now-live `onDeletionOf` bus)
 * single-sourced (RESEARCH "Don't Hand-Roll"); the link-excess trim routes through the
 * `trash` primitive (a link card is trashed individually, not the whole permanent).
 *
 * §17-1-2 note: rule checks aren't performed during rule processing (§17-1-2-1) or
 * during effect processing (§17-1-2-2). The `ruleProcessing` latch below satisfies
 * §17-1-2-1 (a re-entrant call, e.g. from an [On Deletion] triggered BY engine sweep's own
 * deletePermanent, returns false from `doRuleProcess` until engine pass finishes). §17-1-2-2
 * is satisfied by construction of `resolveTiming` (stack.ts): the sweep runs only before a
 * timing window starts and after each single triggered effect FULLY resolves — never
 * between two instructions inside one effect's own body, matching the rule's own worked
 * example (a "-3000 DP and <Security A. -1>" effect is checked only after BOTH clauses
 * apply). A timing window opened by a rule-produced movement cannot start a second sweep:
 * the active outer fixpoint owns the rule work and the pending triggers until it converges.
 */
export declare function ruleProcess(engine: GameEngine): Promise<void>;
/**
 * Run the movement half of a rule check while retaining its reactions for a later
 * trigger window. Arts Digivolve needs engine split: a Digimon reduced to 0 DP by the
 * used Option is deleted after the digivolution placement, and that deletion's
 * reactions trigger at the same time as the new card's [When Digivolving] effects
 * (BT26-031 Q6998). The turn player's entry effects therefore resolve first, while
 * the opponent's retained [On Deletion] reactions follow from the same checkpoint.
 */
export declare function collectRuleProcessMovements(engine: GameEngine): Promise<PooledRuleDeletion[]>;
/** A synchronous quiet-board gate that avoids adding awaits to ordinary timing windows. */
export declare function hasRuleProcessPending(engine: GameEngine): boolean;
/** Stage rule-check reactions in the timing window that opened this checkpoint. */
export declare function collectRuleProcessPending(engine: GameEngine): Promise<CollectedEffect[]>;
/** Collect deletion reactions without opening a competing timing window. */
export declare function collectDeletionPending(engine: GameEngine, pool: readonly PooledRuleDeletion[]): CollectedEffect[];
/**
 * The `while (doRuleProcess())` fixpoint itself: run every sweep, pass after pass, until
 * the board holds no rule violation. Returns without reacting to anything it removed —
 * the pass's triggers are pooled (see {@link ruleTriggerPool}).
 */
export declare function runRuleProcessFixpoint(engine: GameEngine): Promise<void>;
/**
 * React, ONCE, to everything the rule-check fixpoint just did: the pooled deletions of
 * every sweep and the watcher events they raised, as a single simultaneous group.
 *
 * §17-1-3 makes rule-check processing simultaneous and §15-4-3-3 makes the effects it
 * triggers simultaneous with each other; §15-4-3-4/-3-5 then have the turn player choose
 * an activation order for their own group and exhaust it before the opponent's. The
 * resolver already implements that ordering for one window, so the pass merges into one
 * window: the deleted sets are unioned (the [On Deletion] gate admits candidates by
 * `deletedInstanceIds`) and the deferred watchers ride along as pending triggers of the
 * same window — the seam `withPendingSubTriggers` uses for every other event. Sweep order
 * therefore stops being observable, which is why the sweeps keep their §17-1-3 order.
 *
 * The window runs through {@link runTimingWindow}: the fixpoint has converged and no card
 * body is on the stack, so the §15-4-4 "wait for the causing effect" deferral has nothing
 * left to wait for. Deletions caused INSIDE engine window are ordinary derived triggers and
 * take the normal deferral path again (the pool is already released).
 */
export declare function flushRuleTriggerPool(engine: GameEngine, pool: readonly PooledRuleDeletion[]): Promise<void>;
/**
 * The card instances that could contribute an effect at a timing — the union of the
 * zones the source `GetSkillInfos` (documented behavior) scans: each player's field
 * permanents (top card + digivolution stack + linked cards), hand, trash, and
 * face-up security, for BOTH players. The framework's `gatherTriggeredEffects`
 * then applies the per-effect timing/`when`/per-turn-limit filter, so over-listing
 * here is harmless (a card with no effect at the timing contributes nothing).
 */
export declare function listCandidateInstances(engine: GameEngine): CardInstance[];
/**
 * Identify the exact effect-source role occupied by an instance. Phase-boundary
 * windows snapshot engine value so an instance that was merely present in a stack,
 * linked slot, or loose zone cannot gain a newly available printed effect after it
 * moves during resolution of that same physical boundary.
 */
export declare function candidateSourceLocation(engine: GameEngine, instanceId: string): string | undefined;
/** Push a permanent's top card, digivolution-stack cards, and linked cards. */
export declare function collectPermanentInstances(engine: GameEngine, permanent: Permanent, out: CardInstance[]): void;
/** Resolve a set of instance ids to live CardInstances anywhere on the board. */
export declare function instancesById(engine: GameEngine, instanceIds: readonly string[]): CardInstance[];
/** Allocate a permanentId unique within the match (subsystem: play-card / digivolve). */
export declare function nextPermanentId(engine: GameEngine): string;
export declare function nextInstanceId(engine: GameEngine): string;
//# sourceMappingURL=ruleProcess.d.ts.map