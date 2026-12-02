import { CardInstance, Zone, type GameState, type PlayerState, type Permanent, type Seat } from "@aegis/shared";
/**
 * Small, pure, source-faithful state helpers the digivolve action composes from
 * (subsystem: digivolve; sources: documented behavior, documented behavior, documented behavior).
 *
 * These are intentionally narrow: just the reads/mutations digivolve needs that
 * are not yet owned by another subsystem's module. Anything broader (the full
 * memory gauge convention, generic primitives, the effect stack) stays in its own
 * subsystem; digivolve receives those via injected dependencies (see DigivolveDeps
 * in digivolve.ts) so it neither duplicates nor pre-empts them.
 */
/** The seat opposing `seat` (source Player.Enemy). */
export declare function opponentOf(seat: Seat): Seat;
/** The PlayerState for a seat. `state.players` is indexed by seat (index === seat). */
export declare function playerAt(state: GameState, seat: Seat): PlayerState | undefined;
/** Find a battle-area Permanent by id for a given player. */
export declare function findBattleAreaPermanent(player: PlayerState, permanentId: string): Permanent | undefined;
/**
 * Find a Permanent owned by the player in either the battle area or the
 * breeding area. Digivolve is legal on both targets during the Main phase.
 */
export declare function findOwnedPermanent(player: PlayerState, permanentId: string): Permanent | undefined;
/**
 * Locate a card instance in a seat's hand and report its index, or undefined when
 * it is not there. Digivolve sources the higher-level card from hand (the
 * `digivolve` intent in API-CONTRACT carries a hand instanceId).
 */
export declare function findInHand(player: PlayerState, instanceId: string): {
    instance: CardInstance;
    index: number;
} | undefined;
/** Where a given instance currently lives for its owner, or undefined if nowhere obvious. */
export declare function zoneOfInstance(player: PlayerState, instanceId: string): Zone | undefined;
/**
 * Stack the digivolving card onto a permanent, returning the prior top card
 * (the new top's immediate digivolution source).
 *
 * Mirrors the source evolve step in documented behavior (`permanent.AddCardSource(card)`
 * after capturing the base card). In this model a
 * single ordered `cardSources` list is mutated with an Insert(0, card); the Aegis
 * schema splits that into `topCard` + `stack` (stack ordered bottom..just-below-top),
 * so the prior top is appended to the END of `stack` (it becomes the card directly
 * beneath the new top) and the new card becomes `topCard`.
 *
 * Pure with respect to other zones: the caller is responsible for having already
 * removed `newTop` from the hand (digivolve.ts does this) so the instance is not
 * double-counted.
 */
export declare function pushDigivolution(permanent: Permanent, newTop: CardInstance): CardInstance;
/** Place the selected App Fusion link above the prior top, preserving all other links. */
export declare function moveLinkOntoStack(permanent: Permanent, instanceId: string): CardInstance | undefined;
/**
 * Remove and return the hand instance at `index` (the digivolving card leaving the
 * hand to become the new top). Splicing keeps the ArraySchema indices consistent
 * for Colyseus delta sync.
 */
export declare function takeFromHand(player: PlayerState, index: number): CardInstance | undefined;
//# sourceMappingURL=digivolveState.d.ts.map