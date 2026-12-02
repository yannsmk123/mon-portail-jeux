import { Permanent, type CardDefinition, type GameState, type PlayerState, type Seat } from "@aegis/shared";
/**
 * The breeding-phase verbs `hatchEgg` and `moveFromBreeding` (subsystem:
 * deck-and-setup / breeding; source: Comprehensive Rules §6-4 "Breeding Phase",
 * §4-16 "Moving", §4-17 "Hatching a Digi-Egg").
 *
 * During the breeding phase the turn player may perform exactly ONE of: hatch a
 * Digi-Egg, move a Digimon from the breeding area to the battle area, or do nothing
 * (§6-4-1). This module implements the two mutating choices; "do nothing" is just not
 * calling either.
 *
 *   - hatchEgg (§4-17): take the top card of the Digi-Egg deck and place it face-up
 *     in the breeding area. Only when the breeding area is empty and the egg deck is
 *     non-empty.
 *   - moveFromBreeding (§4-16): move the breeding-area Digimon to the battle area.
 *     Only a Digimon WITH DP can be moved (§4-16-2) — a normal freshly hatched Lv.2
 *     Digi-Egg has no DP and must first digivolve. EX2-007 Mother D-Reaper is the
 *     printed-DP exception and can move directly (official Q3276).
 *
 * Server-authoritative and platform-independent. `validate*` mutate nothing; `apply*` mutate
 * only the passed schema instances and forward narration through an optional emit.
 * No memory is spent and nothing is drawn (breeding actions have no memory cost).
 */
export interface HatchEggIntent {
    type: "hatchEgg";
}
export interface MoveFromBreedingIntent {
    type: "moveFromBreeding";
    permanentId: string;
}
/** Stable rejection reasons (subset of the API-CONTRACT intent-validation vocabulary). */
export type BreedingRejection = "not-your-turn" | "wrong-phase" | "decision-pending" | "game-over" | "no-such-player" | "breeding-occupied" | "egg-deck-empty" | "breeding-empty" | "not-movable" | "move-prohibited";
/** Events these actions narrate (subset of @aegis/shared ServerEvent). */
export type BreedingEvent = {
    kind: "hatched";
    seat: Seat;
    cardId: string;
    permanentId: string;
} | {
    kind: "movedFromBreeding";
    seat: Seat;
    cardId: string;
    permanentId: string;
} | {
    kind: "cardsMoved";
    instanceIds: string[];
    from: string;
    to: string;
};
/** Injected side effects (just narration; breeding has no cost / draw / effect timing). */
export interface BreedingDeps {
    /** Allocate a permanentId unique within the match. */
    nextPermanentId(): string;
    /**
     * Whether a seat-level move prohibition (RestrictPlay mode move/playOrMove, e.g. EX7-014
     * "your opponent can't ... move Digimon with 6000 DP or less") forbids `seat` from moving
     * `definition` out of the breeding area right now. Optional: when absent no move is
     * prohibited. The breeding move is the moving seat's own action, so the prohibition on that
     * seat applies (KB EX7-014 Q3835/Q6509). The engine binds this to the continuous ledger.
     */
    moveProhibited?(state: GameState, seat: Seat, definition: CardDefinition): boolean;
    /** Optional narration hook (server -> client event log). */
    emit?: (event: BreedingEvent) => void;
}
/** What hatch/move produced (for the caller / tests / log). */
export interface BreedingOutcome {
    permanentId: string;
    cardId: string;
}
/**
 * Validate a hatch: it must be the turn player's breeding phase, no decision open,
 * the breeding area empty (§4-17 "only when there are no Digimon in the breeding
 * area"), and the egg deck non-empty (§4-17-2).
 */
export declare function validateHatchEgg(state: GameState, seat: Seat): {
    ok: false;
    reason: BreedingRejection;
} | {
    ok: true;
    player: PlayerState;
};
/**
 * Hatch the top Digi-Egg into the breeding area as a face-up Permanent
 * (`inBreeding = true`). DP is seeded from the egg's definition (0 for a Lv.2
 * Digi-Egg). Returns the new permanent, or a rejection if illegal.
 */
export declare function applyHatchEgg(state: GameState, seat: Seat, deps: BreedingDeps): {
    ok: false;
    reason: BreedingRejection;
} | {
    ok: true;
    outcome: BreedingOutcome;
};
/**
 * Validate a move: the turn player's breeding phase, no decision open, a card present
 * in the breeding area, and that card a Digimon WITH DP (§4-16-2). The intent's
 * `permanentId` must match the breeding-area permanent.
 */
export declare function validateMoveFromBreeding(state: GameState, seat: Seat, intent: MoveFromBreedingIntent, deps?: Pick<BreedingDeps, "moveProhibited">): {
    ok: false;
    reason: BreedingRejection;
} | {
    ok: true;
    player: PlayerState;
    permanent: Permanent;
};
/**
 * Move the breeding-area Digimon to the battle area (`inBreeding = false`). Returns
 * the moved permanent, or a rejection if illegal.
 */
export declare function applyMoveFromBreeding(state: GameState, seat: Seat, intent: MoveFromBreedingIntent, deps: Pick<BreedingDeps, "emit" | "moveProhibited">): {
    ok: false;
    reason: BreedingRejection;
} | {
    ok: true;
    outcome: BreedingOutcome;
};
/**
 * Whether the turn player has any legal breeding action available right now
 * (hatch or move). The engine uses this to decide whether to open the breeding
 * decision window at all (§6-4 "do nothing" is automatic when nothing else is
 * possible, so the loop need not pause for input).
 */
export declare function canHatch(state: GameState, seat: Seat): boolean;
export declare function canMove(state: GameState, seat: Seat): boolean;
//# sourceMappingURL=breeding.d.ts.map