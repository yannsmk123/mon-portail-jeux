import type { GameState, Seat, IntentResult, RejectReason } from "@aegis/shared";
import type { GameStateAccess } from "../state/access.js";
import type { CombatController } from "../combat/controller.js";
import { type ContinuousLegalityReader } from "../combat/legality.js";
/**
 * The `declareBlock` / `declineBlock` verbs (subsystem: attack-and-block).
 *
 * During an open block window the defending seat either names a blocker or passes.
 * Mirrors the blocker-selection step of AttackProcess.BlockTiming (cs:322-405):
 * the selectable set is the eligible blockers, and choosing one routes into
 * SwitchDefender. Here the controller holds the open window; these verbs just
 * validate that it is this seat's window and (for declare) that the chosen blocker
 * is legal, then resolve it. The block-window contract is modelled as first-class
 * intents (not a generic decisionId round-trip), exactly as API-CONTRACT.md
 * section 6 "Attack into security" describes.
 */
export interface BlockDeps {
    readonly state: GameState;
    readonly access: GameStateAccess;
    readonly combat: CombatController;
    /** Shared continuous-rule reader (ledger): ＜Blocker＞ requirement + "can't block". */
    readonly continuous?: ContinuousLegalityReader;
}
/** Declare `blockerPermanentId` as the blocker for the current attack. */
export declare function applyDeclareBlock(deps: BlockDeps, seat: Seat, intent: {
    blockerPermanentId: string;
}): IntentResult;
/** Pass the open block window (the attack proceeds to the player / its target). */
export declare function applyDeclineBlock(deps: BlockDeps, seat: Seat): IntentResult;
/**
 * Validate a declareBlock. Returns null when legal, else a RejectReason:
 *   - no open window, or it is not this seat's window;
 *   - the named permanent is not a legal blocker for the current attacker.
 */
export declare function validateDeclareBlock(deps: BlockDeps, seat: Seat, blockerPermanentId: string): RejectReason | null;
//# sourceMappingURL=block.d.ts.map