import { type IntentResult, type RejectReason, type Seat } from "@aegis/shared";
import { type HatchEggIntent, type MoveFromBreedingIntent } from "../../actions/breeding.js";
import type { GameEngine } from "../../GameEngine.js";
/**
 * Route the hatchEgg verb (subsystem: breeding). Applies the action synchronously
 * (breeding has no cost / draw / awaited effect), and on success closes the open
 * breeding window — the turn player's single breeding action is spent (§6-4-1).
 */
export declare function handleHatchEgg(engine: GameEngine, seat: Seat, intent: HatchEggIntent): IntentResult;
/**
 * Route the moveFromBreeding verb (subsystem: breeding). Applies the action and, on
 * success, closes the open breeding window (the single breeding action is spent).
 */
export declare function handleMoveFromBreeding(engine: GameEngine, seat: Seat, intent: MoveFromBreedingIntent): IntentResult;
/**
 * The turn's one breeding action is already taken and its triggers are still settling
 * (BT16-082's reveal, BT17-093's hatch watcher). A decision those triggers opened is the
 * more specific refusal, matching the breeding verbs' own validation order.
 */
export declare function breedingActionSpentReason(engine: GameEngine): RejectReason;
/**
 * Handle an endPhase during the Breeding phase: the turn player chooses to do
 * nothing, closing the breeding window (§6-4-1-3). Rejected when it is not engine
 * seat's open breeding window.
 */
export declare function handleBreedingSkip(engine: GameEngine, seat: Seat): IntentResult;
//# sourceMappingURL=breeding.d.ts.map