import type { Client } from "colyseus";
import { Permanent, type CardColor, type CardInstance, type Seat } from "@aegis/shared";
import { type VisibilityZone, type VisibilityPort } from "../state/access.js";
import { type Decklist } from "#api/engine/setup";
import { type ScenarioFixture } from "../scenario/fixture.js";
import type { SeatJoinOptions } from "./types.js";
import type { GameEngine } from "../GameEngine.js";
/**
 * Attach a connected client to a seat and stage their decklist. A placeholder
 * PlayerState (name + session, empty zones) is seated immediately so the room can
 * build engine seat's StateView on join; the real zones (deck/egg/hand/security) are
 * materialized from the staged decklist by {@link startMatch} when both seats are
 * present and setup runs.
 *
 * The client deck is attacker-controlled, so it is validated against the
 * deck-construction rules (50 main + ≤5 eggs, per-card copy limits, banlist
 * single-card restrictions) BEFORE anything is staged. An illegal deck throws,
 * which propagates out of {@link AegisRoom.onJoin} as a Colyseus seat rejection;
 * neither {@link PlayerState} nor the staged decklist is created for the seat.
 *
 * A fully-empty deck (`mainDeck` and `eggDeck` both empty) is the headless
 * board-setup sentinel used by engine unit tests that hand-build the board and
 * never run {@link startMatch}; it bypasses validation. A real client join always
 * sends a populated deck, and the 50-card size rule rejects an empty deck for
 * actual play, so engine sentinel cannot seat a playable illegal deck.
 */
export declare function seatPlayer(engine: GameEngine, seat: Seat, sessionId: string, options: SeatJoinOptions): void;
/** Readiness belongs to the current occupant, not permanently to a seat. */
export declare function clearReady(engine: GameEngine, seat: Seat): void;
/**
 * Begin the match once both seats are filled (subsystem: deck-and-setup). Runs the
 * official pre-game procedure (Comprehensive Rules §5-2) and then starts the turn
 * loop:
 *
 *   1. choose the first player deterministically from the match seed (stands in for
 *      §5-2-1-3 rock-paper-scissors until a coin-toss intent flow is added),
 *   2. {@link runSetup}: build both players' zones from their decklists, shuffle
 *      deck + egg deck (seeded), deal 5-card opening hands, memory := 0, record the
 *      first player (§5-2-1-1/2/4/7),
 *   3. emit `matchStarted`,
 *   4. open the mulligan window for each seat, first player first (§5-2-1-4/5):
 *      a redraw reshuffles the hand back and draws 5 again, on the SAME seeded
 *      stream,
 *   5. {@link finalizeSecurity}: set each seat's 5-card face-down security stack
 *      from the post-mulligan deck top (§5-2-1-6),
 *   6. start the turn loop at turn 1 with the first player (§5-2-1-8); the
 *      first player's first Draw is skipped by the turn machine.
 *
 * Async (the mulligan window awaits client input); fire-and-forget from the room.
 */
export declare function startMatch(engine: GameEngine): void;
export declare function runMatch(engine: GameEngine): Promise<void>;
/**
 * Development-only alternative to {@link startMatch}: skip the pre-game procedure, lay a
 * fixture board, and start the real turn loop on it. The room only
 * exposes engine outside production.
 */
export declare function startScenarioFixture(engine: GameEngine, fixture: ScenarioFixture): void;
/** Gather both staged decklists; undefined if either seat has not staged one. */
export declare function collectStagedDecks(engine: GameEngine): [Decklist, Decklist] | undefined;
/**
 * Decide the first player. The rulebook uses rock-paper-scissors (§5-2-1-3); since
 * Aegis has no such intent yet, the choice is derived deterministically from the
 * server-only match seed so a given seed always yields the same first player (and
 * tests are reproducible). Replace with the coin-toss intent flow when added.
 */
export declare function chooseFirstPlayer(engine: GameEngine): Seat;
/**
 * Run the mulligan window for both seats in turn order (first player first,
 * §5-2-1-4). Each seat is prompted via the MulliganCoordinator and answers with a
 * `mulligan` intent; a redraw is applied on the seat's own seeded PRNG stream.
 */
export declare function runMulliganWindow(engine: GameEngine, firstSeat: Seat): Promise<void>;
/**
 * Drive the full turn loop to completion (subsystem: turn-phase-state-machine).
 * Async and fire-and-forget from the caller's perspective; surfaces a fatal engine
 * error to the room rather than letting the promise reject silently.
 */
export declare function startTurnLoop(engine: GameEngine): Promise<void>;
/**
 * Drive exactly ONE turn (Active -> Draw -> Breeding -> Main -> End) through the real
 * turn machine and its real timing wiring. Test-only seam: it is a thin pass-through
 * to `turnMachine.runTurn()` (no new game logic) so a harness can open the OnStartTurn
 * / OnEndTurn windows — which fire effects through the real `fireTiming` — without
 * spinning up the full `run()` loop (whose interactive Main phase blocks on client
 * verbs). The Main phase still blocks until the turn player sends an `endPhase` intent
 * (MainPhaseController), so the caller awaits engine promise while feeding that intent.
 *
 * This exists because two turn-window effects (Start-of-Your-Turn SetMemory, the
 * end-of-turn timings) are only reachable through the loop; the hand-laid intent
 * harness has no beginTurn intent. Mirrors the `startTurnLoop` pattern (it likewise
 * delegates straight to the turn machine). NOT part of the production intent surface.
 */
export declare function runOneTurn(engine: GameEngine): Promise<void>;
/**
 * Build the per-seat filtered view of state (hidden zones redacted).
 *
 * The secret PlayerState zones carry @view(PRIVATE_VIEW_TAG); buildStateView
 * unlocks only THIS seat's own private zones, so the opponent never receives the
 * card identities in your deck, egg deck, hand, or face-down security. The public
 * board (battle areas, breeding, trash, memory, phase) and the per-zone count
 * mirrors stay visible to both. See engine/state/visibility.ts.
 *
 * syncPublicCounts is called first so the public counts reflect the current zone
 * sizes at the moment a client joins / its view is (re)built. The per-state-patch
 * refresh of those counts is the room/turn-loop's responsibility (it must call
 * syncPublicCounts before each broadcast); that hook is owned by the
 * intent-protocol-and-room subsystem.
 */
export declare function makeStateView(engine: GameEngine, seat: Seat | undefined): Client["view"];
/**
 * Bring an EXISTING per-seat StateView up to date in place, instead of replacing
 * it. The room MUST use engine (not `makeStateView`) for every mid-match refresh —
 * see `engine/state/visibility.ts`'s `refreshStateView` for why replacing a
 * connected client's view wholesale silently strands the removal of any card
 * that just left a `@view`-tagged zone (e.g. a card played from hand), and
 * `AegisRoom.rebuildClientViews` for the call site engine backs.
 */
export declare function refreshStateView(engine: GameEngine, view: Client["view"], seat: Seat | undefined): void;
/** Release a client's view of the cards that left its sight; the room calls it after each patch. */
export declare function forgetWithheldCards(engine: GameEngine, view: Client["view"], seat: Seat | undefined): void;
/**
 * Install the mutation seam's visibility port for both seats. `notify` is called once per
 * card arrival in a loose zone; the room turns that into an `exposeCardInZone` per connected
 * client. Idempotent — installing again simply replaces the callback.
 *
 * Without engine the private zones are never exposed mid-match (the per-patch full walk that
 * used to do it was removed: it re-queued a forced ADD for every field of every card on
 * every patch, so each patch carried the whole state).
 */
export declare function installVisibility(engine: GameEngine, notify: VisibilityPort): void;
/**
 * Apply one card arrival to one client's view. Thin pass-through to the visibility policy
 * so the room stays free of StateView details, mirroring `refreshStateView` above.
 */
export declare function exposeCardToView(engine: GameEngine, view: Client["view"], viewerSeat: Seat | undefined, ownerSeat: Seat, zone: VisibilityZone, card: CardInstance): void;
/**
 * Refresh the public per-zone count mirrors from the (hidden) zone arrays so the
 * opponent's view shows correct deck/hand/security sizes (subsystem:
 * intent-protocol-and-room). The room calls engine from `onBeforePatch`, i.e. before
 * every state broadcast, which is the documented owner of engine refresh (the private
 * arrays are redacted per-seat, so only these counts convey their sizes).
 */
export declare function syncCounts(engine: GameEngine): void;
export declare function handleReconnect(engine: GameEngine, seat: Seat): void;
export declare function handleDisconnect(engine: GameEngine, seat: Seat, consented: boolean): void;
/**
 * Handle a seat disconnecting. `handleDisconnect` marks PlayerState.connected =
 * false; on a consented drop (or once the grace period elapses) the caller
 * resolves the match as a surrender. The grace-period clock lives in
 * `AegisRoom.onLeave` via Colyseus's `allowReconnection`.
 */
/**
 * Close an unanswered combat prompt at its safe default (the room's answer-timeout
 * backstop). Returns whether a window was open to close.
 */
export declare function expireCombatWindow(engine: GameEngine): boolean;
/**
 * A permanent's EFFECTIVE color set (static-continuous-effects subsystem, LOCKED Q4): its
 * top card's printed colors UNIONED with every continuously-derived color grant
 * layering (BaseCardColors then each active color-grant appends, then Distinct;
 * documented behavior). Server-authoritative: the set is recomputed by the engine layering
 * pass, never supplied by a client. The color-legality consumers (engine play-time gate and
 * the digivolve EvoCost color check) read engine instead of the printed colors. An empty
 * top card yields no colors.
 */
export declare function effectiveColorsOf(engine: GameEngine, permanent: Permanent): CardColor[];
/**
 * A permanent's EFFECTIVE link limit:
 * the base 1 plus the sum of every active `<Link +N>` grant keyed to engine permanent in
 * the continuous-effect ledger. Server-authoritative — `runLink` and the rule sweep read
 * engine to cap how many link cards a Digimon may hold; a client never supplies the cap.
 */
export declare function linkMaxOf(engine: GameEngine, permanent: Permanent): number;
//# sourceMappingURL=matchLifecycle.d.ts.map