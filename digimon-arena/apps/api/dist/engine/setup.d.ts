import type { StatefulRng } from "#api/engine/random/StatefulRng";
import { PlayerState, type GameState, type Seat } from "@aegis/shared";
/**
 * Match setup: build each seat's zones from its decklist and run the official
 * pre-game procedure (subsystem: deck-and-setup; source: Comprehensive Rules §5-2
 * "Pre-Game Preparations", reproduced in tools/kb rules).
 *
 * The KB §5-2-1 sequence this implements, in order:
 *   1. §5-2-1-1  shuffle the deck (face down),
 *   2. §5-2-1-2  shuffle the Digi-Egg deck,
 *   3. §5-2-1-3  decide the first/second player,
 *   4. §5-2-1-4  each draws 5 for their opening hand,
 *   5. §5-2-1-4/5 each may redraw (mulligan) once — return hand, shuffle, draw 5,
 *   6. §5-2-1-6  set the top 5 cards of the deck as the face-down security stack
 *                (the top card of the deck becomes the BOTTOM of the security stack),
 *   7. §5-2-1-7  place the memory gauge at 0,
 *   8. §5-2-1-8  the game begins with the first player's turn.
 *
 * Everything here mutates only the passed schema instances and is driven by an
 * injected, seeded PRNG so a match is fully reproducible from one seed (API-CONTRACT
 * §7 "Determinism": the seed is server-only; clients see counts, never order). The
 * engine owns *when* mulligan/first-player are decided (they need a client round
 * trip); this module owns the deterministic mechanics each decision triggers.
 */
/** A deterministic PRNG returning floats in [0, 1). */
export type Rng = () => number;
export declare function makeRng(seed: number, randomKey?: string): StatefulRng;
/**
 * Derive an independent sub-seed for a seat so the two decks shuffle from different
 * streams of the one match seed (otherwise identical decklists would shuffle
 * identically). Deterministic in the match seed, so the match stays reproducible.
 */
export declare function seatSeed(matchSeed: number, seat: Seat): number;
/**
 * In-place Fisher-Yates shuffle driven by the injected PRNG (uniform). Returns the
 * same array for convenience. Iterating high->low and swapping with a uniformly
 * chosen earlier-or-equal index is the standard unbiased shuffle.
 */
export declare function shuffleInPlace<T>(items: T[], rng: Rng): T[];
/** A decklist as flat card-id lists (the room join-options shape). */
export interface Decklist {
    mainDeck: string[];
    eggDeck: string[];
    mainDeckArts?: string[];
    eggDeckArts?: string[];
}
/**
 * Load a seat's deck and egg deck from a decklist into a PlayerState, resetting all
 * board zones to empty (steps before the shuffle). The deck/egg-deck CardInstances
 * are created here; the board zones (hand, security, battle area, breeding, trash)
 * start empty and are populated by {@link runSetup}. Instance ids are unique within
 * the seat (and, via the seat prefix, within the match).
 *
 * Mutates the passed PlayerState IN PLACE so an already-seated placeholder (whose
 * object identity a per-seat StateView may already reference) keeps that identity —
 * critical for visibility: the owner's view is bound to this exact PlayerState
 * object, so it must not be swapped for a new one.
 *
 * Likewise, the ArraySchema field INSTANCES must not be replaced: Colyseus StateView
 * tracks each ArraySchema by the specific ChangeTree registered at view.add() time, so
 * swapping them for new objects silently breaks visibility (the client never sees cards
 * dealt into the new arrays). All zone resets therefore clear-and-repopulate in place.
 */
export declare function loadDeckInto(player: PlayerState, seat: Seat, deck: Decklist, randomKey?: string): PlayerState;
/**
 * Create a fresh PlayerState for a seat and load a decklist into it. Convenience for
 * tests and standalone setup; the engine reuses the already-seated placeholder via
 * {@link loadDeckInto} to preserve its StateView identity.
 */
export declare function buildPlayerState(seat: Seat, sessionId: string, displayName: string, deck: Decklist): PlayerState;
/** Which pile a {@link shuffleDecks} pass just randomized, for the `deckShuffled` event. */
export type ShuffledDeck = "deck" | "eggDeck";
/**
 * Shuffle a seat's deck and egg deck in place (Comprehensive Rules §5-2-1-1/2).
 *
 * `onShuffled` is invoked once per pile, immediately after that pile is randomized, so a
 * caller can narrate the shuffle without re-deriving when one happened. It lives here
 * rather than at the call sites because this is the only deck shuffle in the game: every
 * printed "shuffle" in the card pool shuffles a SECURITY stack, not a deck (see the §3-2-3
 * invariant asserted in interactionAudit.test.ts).
 */
export declare function shuffleDecks(player: PlayerState, rng: Rng, onShuffled?: (deck: ShuffledDeck) => void): void;
/**
 * Draw the opening hand: move the top {@link OPENING_HAND_SIZE} cards from the deck to
 * the hand (Comprehensive Rules §5-2-1-4). The hand is private; cards stay face-down
 * in the schema (the owner's view still shows them — visibility layer).
 */
export declare function dealOpeningHand(player: PlayerState): void;
/**
 * Perform a mulligan redraw for a seat (Comprehensive Rules §5-2-1-5): return the
 * entire hand to the deck, reshuffle the deck, and draw a fresh opening hand. Must be
 * called before the security stack is set (the redraw shuffles the cards that will
 * become security back in). Idempotent guard: marks `hasMulliganed`; calling twice is
 * a no-op after the first (each player may redraw only once).
 */
export declare function mulliganRedraw(player: PlayerState, rng: Rng, onShuffled?: (deck: ShuffledDeck) => void): void;
/**
 * Set the initial security stack (Comprehensive Rules §5-2-1-6): take the top
 * {@link SECURITY_STACK_SIZE} cards of the deck and place them face-down so that the
 * top card of the deck becomes the BOTTOM of the security stack. The schema stores
 * `security[0]` as the TOP of the stack, so the cards drawn off the deck top are
 * pushed in reverse: the first card off the deck ends up last (bottom), the fifth
 * card off the deck ends up at index 0 (top).
 */
export declare function setSecurityStack(player: PlayerState): void;
/** Inputs the full setup needs once both seats are seated. */
export interface SetupInput {
    /** Per-seat session id, display name, and decklist (index === seat). */
    seats: readonly {
        sessionId: string;
        displayName: string;
        deck: Decklist;
    }[];
    /** The first player (Comprehensive Rules §5-2-1-3; here chosen by the engine). */
    firstSeat: Seat;
    /** Master match seed (server-only); per-seat sub-seeds are derived from it. */
    seed: number;
    randomKey?: string;
    /** Narration hook for each pile randomized during setup (see {@link shuffleDecks}). */
    onShuffled?: (seat: Seat, deck: ShuffledDeck) => void;
}
/** Per-seat PRNG used for that seat's shuffles (so a later mulligan reshuffles deterministically). */
export interface SetupResult {
    rngForSeat: (seat: Seat) => StatefulRng;
}
/**
 * Run pre-game setup up to (but not including) the mulligan decisions and the first
 * turn. Builds both PlayerStates into `state.players`, shuffles, deals opening hands,
 * sets the memory gauge to 0, and records the first player — i.e. KB §5-2-1-1
 * through §5-2-1-4 and §5-2-1-7. The security stack (§5-2-1-6) is set AFTER the
 * mulligan window (a redraw reshuffles the would-be security cards back into the
 * deck), so the engine calls {@link setSecurityStack} for each seat once mulligans
 * resolve. Returns the per-seat PRNGs so the engine can drive a later mulligan
 * redraw on the same deterministic stream.
 */
export declare function runSetup(state: GameState, input: SetupInput): SetupResult;
/**
 * Finish setup after the mulligan window: set each seat's security stack from the top
 * of its (post-mulligan) deck (§5-2-1-6). Call once both seats have decided their
 * mulligan. Separated from {@link runSetup} so a redraw can occur in between.
 */
export declare function finalizeSecurity(state: GameState): void;
//# sourceMappingURL=setup.d.ts.map