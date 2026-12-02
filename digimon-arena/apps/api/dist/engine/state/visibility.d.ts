import { StateView } from "@colyseus/schema";
import { type VisibilityZone } from "./access.js";
import { CardInstance, type FinalRevealPlayer, type GameState, type PlayerState, type Seat } from "@aegis/shared";
/**
 * Recompute the public per-zone count fields from the private arrays. These are the
 * only facts about a hidden zone the opponent is allowed to know (mirrors the
 * source HUD showing `HandCards.Count`, `LibraryCards.Count`,
 * `DigitamaLibraryCards.Count`, and the security stack size).
 *
 * Idempotent and side-effect-scoped to the *Count fields. The engine is the single
 * writer of GameState and decides when to call this (at minimum once before each
 * state patch is broadcast, so the counts track the arrays). Returns the same state
 * for convenient chaining in tests.
 */
export declare function syncPublicCounts(state: GameState): GameState;
/**
 * Build a brand-new StateView for one seat. Use this ONLY for a seat's first view
 * (initial join) or a full resync (reconnect), both of which send the client a
 * complete state snapshot rather than a delta — see `refreshStateView` for why a
 * fresh StateView must never be substituted for an existing one mid-match.
 *
 * Pure: constructs and returns a fresh StateView; mutates no GameState.
 */
export declare function buildStateView(state: GameState, seat: Seat | undefined): StateView;
/**
 * Bring an EXISTING StateView up to date with the current state, in place — the
 * mid-match counterpart to `buildStateView`. Callers must reuse the same StateView
 * instance for a seat's whole connected session and refresh it via this function,
 * never replace it with `buildStateView`'s fresh instance once the match is under
 * way.
 *
 * Why: `@colyseus/schema`'s StateView tracks visibility per ChangeTree in a
 * `WeakSet` scoped to that ONE StateView instance. A card that just left a
 * `@view`-tagged zone (e.g. played from hand) needs its owning view to still
 * recognize it as visible at the moment its removal is encoded, so the encoder
 * emits the DELETE op — that recognition lives only in the OLD view (built while
 * the card was still in the zone). Discarding that view for a freshly-built one
 * (whose recursive `unlockInto` walk only sees zones' CURRENT contents) permanently
 * strands the delete: the new view never learns the card was ever visible, so the
 * encoder silently drops the removal and the client's copy of the zone keeps the
 * card forever (confirmed via a standalone encode/decode repro against
 * `@colyseus/schema` 3.0.76 — not a timing race, the update never arrives).
 * `unlockInto` only ever calls `view.add(...)`, so calling it repeatedly on the
 * same instance is safe/idempotent and requires no matching `view.remove(...)`.
 */
export declare function refreshStateView(view: StateView, state: GameState, seat: Seat | undefined): void;
/**
 * Expose one card that just arrived in a loose zone to ONE viewer's StateView — the
 * per-move counterpart to the full walk in `unlockInto`, driven by the mutation seam's
 * `VisibilityPort`. Applies exactly the policy `unlockInto` applies in bulk:
 *
 * - private zone (deck/eggDeck/hand/security): only the owner learns the card exists;
 * - public zone (trash/delayZone): both seats see the card, and its identity is revealed
 *   to a viewer who either owns it or is looking at a face-up card.
 *
 * Called once per arrival, not once per patch. That is the whole point: `StateView.add`
 * force-queues an ADD for every field of the added object (and its children), so calling
 * it per patch for every card makes each patch carry the entire state.
 */
export declare function exposeCardInZone(view: StateView, viewerSeat: Seat | undefined, ownerSeat: Seat, zone: VisibilityZone, card: CardInstance): void;
/**
 * Make `view` stop tracking every card that moved out of its sight. Call it for each client
 * right AFTER a patch is encoded, never before.
 *
 * The client drops a card when the patch carrying its departure arrives. A view that still
 * counts the card as visible keeps encoding later changes to its fields (a deck reveal's
 * `faceUp` flip), and the client logs `"refId" not found` for each one.
 *
 * Why not on arrival, in `exposeCardInZone`: the departure itself is filtered on the card's
 * visibility. A hand's DELETE ships only while the view still sees the card, so hiding it in
 * the same patch strands the card in the client's hand. And `view.remove` is no substitute: it
 * queues a DELETE on the card's new parent, a deck array the client never received.
 *
 * Each card is checked against its zone at call time, so a card that came back into sight
 * before the patch (deck to trash) is left alone. A card hidden here is re-introduced in full
 * by the next `view.add` when it becomes visible again.
 */
export declare function forgetWithheldCards(view: StateView, state: GameState, viewerSeat: Seat | undefined): void;
/**
 * Diagnostics-only: the private zones of a player as plain arrays. Used by tests and
 * any future server-side audit to assert what would be redacted. Not part of the
 * sync path.
 */
export declare function privateZoneSnapshot(player: PlayerState): readonly CardInstance[][];
/**
 * Every hidden zone of both players, for the `finalReveal` event sent once the match is over.
 * The StateView policy above stays untouched: once nothing can change the outcome, the identities
 * travel as a plain event payload instead of unlocking the schema's private fields.
 */
export declare function finalRevealOf(state: GameState): FinalRevealPlayer[];
//# sourceMappingURL=visibility.d.ts.map