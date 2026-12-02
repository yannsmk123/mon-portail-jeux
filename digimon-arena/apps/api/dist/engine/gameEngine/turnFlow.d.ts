import { type CardInstance, type Seat } from "@aegis/shared";
import { type DurationBoundary as TurnBoundary } from "../TurnStateMachine.js";
import type { GameEngine } from "../GameEngine.js";
/**
 * Expire duration-scoped modifiers/rules at a turn/phase boundary, then re-derive
 * the continuous tier (subsystems: static-continuous-effects, effect-primitives).
 * Maps the turn-machine's boundary vocabulary to the ledgers' `DurationBoundary`
 * (whose seat-relative sweeps mirror how the engine's `Until*Effects`
 * clearing): a per-turn-end boundary sweeps both ledgers relative to the seat whose
 * turn just ended, so an `UntilOwnerTurnEnd` buff clears on its owner's end and an
 * `UntilOpponentTurnEnd` buff clears on the opponent's. The recompute that follows
 * re-applies the still-valid persistent effects from the post-sweep board.
 *
 * `ownerTurnStart` carries no modifier expiry of its own. `ownerActivePhaseEnd`
 * sweeps phase-scoped entries after the active-phase unsuspend, including the
 * `UntilNextUntap` window used by "during the next unsuspend phase" effects.
 */
export declare function sweepDurations(engine: GameEngine, boundary: TurnBoundary): Promise<void>;
/** Open an identity token for one battle, so nested battles do not sweep parent grants. */
export declare function beginBattleScope(engine: GameEngine): number;
export declare function endBattleScope(engine: GameEngine, scopeId: number): void;
/** Expire battle grants after its reactions, independently of the enclosing attack. */
export declare function sweepBattleDurations(engine: GameEngine, scopeId?: number): Promise<void>;
/** Expire attack grants, including unused battle grants when no battle occurred. */
export declare function sweepCombatDurations(engine: GameEngine): Promise<void>;
/**
 * Unsuspend the turn player's permanents at the start of the Active phase
 * (Comprehensive Rules §6-2: "the turn player unsuspends all of their Digimon and
 * Tamers on the field at the same time"). Returns the permanent ids actually
 * flipped from suspended to unsuspended (for the event log). Breeding-area
 * permanents are also unsuspended (the source ActivePhase unsuspends every
 * controlled permanent).
 *
 * §16-11 ＜Reboot＞: opponent's Digimon with engine keyword also unsuspend during
 * the turn player's unsuspend phase.
 */
export declare function unsuspendForActivePhase(engine: GameEngine, seat: Seat): Promise<string[]>;
export declare function unsuspendAllForSeat(engine: GameEngine, seat: Seat): Promise<string[]>;
/**
 * Unsuspend every opponent permanent that has ＜Reboot＞ and is eligible
 * to unsuspend (§16-11).
 */
export declare function unsuspendRebootForSeat(engine: GameEngine, seat: Seat): string[];
/**
 * Drive the interactive breeding phase (Comprehensive Rules §6-4). Opens the
 * breeding window for the turn player via the BreedingPhaseController; the player
 * takes at most one breeding action (the hatchEgg / moveFromBreeding intents drive
 * it) or skips with endPhase. When no breeding action is possible the window
 * auto-skips with no client round-trip (§6-4-1-3).
 */
export declare function runBreedingPhase(engine: GameEngine, seat: Seat): Promise<void>;
/**
 * Interim draw primitive: move the top `n` cards from a seat's deck to its hand,
 * returning the moved instances. Mirrors the source `rule implementation(owner, n).Draw()`
 * (deck top -> hand). The deck-out loss check is the security-and-win-check
 * subsystem's responsibility; engine stops at an empty deck and returns fewer cards.
 *
 * TODO(effect-primitives / deck-and-setup): replace with the canonical draw once
 *   that subsystem lands (which will also fire OnDraw and trigger deck-out loss).
 */
export declare function drawCards(engine: GameEngine, seat: Seat, n: number): Promise<CardInstance[]>;
//# sourceMappingURL=turnFlow.d.ts.map