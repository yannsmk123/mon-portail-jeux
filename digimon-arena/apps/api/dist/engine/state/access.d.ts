import { type GameState, type PlayerState, type Permanent, type CardInstance, type Seat, type ServerEvent, CardKind, Zone } from "@aegis/shared";
/**
 * The slice of `MemoryGauge` `<Overflow>` needs (mirrors `effects/primitives.ts`'s
 * `MemoryPort`): a structural type, not an import of the concrete class, so this module
 * stays decoupled from the memory-gauge subsystem and both `MemoryGauge` and `MemoryPort`
 * satisfy it without a cast.
 */
interface OverflowMemoryPort {
    addMemoryForSeat(seat: Seat, amount: number, reason?: string): void;
}
/**
 * The narration channel, in the same shape `MemoryGauge` and `WinCheck` take it: a plain
 * function, so a caller that only mutates state (most unit tests) constructs this class
 * without one and simply narrates nothing.
 */
type EventPort = (event: ServerEvent) => void;
/**
 * The single mutation seam for game state. Every raw zone mutation lives in this
 * module and nowhere else — enforced by `mutationSeam.guard.test.ts`. Callers move
 * cards through these functions instead of touching `ArraySchema` directly, so the
 * owner-routing rule (a card always returns to its owner's zone) and future per-move
 * bookkeeping (visibility, count mirrors) have exactly one home to live in.
 *
 * The low-level functions take a `PlayerState` so state-free setup code and the
 * effect primitives (which already hold a `player()` accessor) can call them without
 * a GameStateAccess instance; `GameStateAccess` re-exposes the higher operations as
 * methods for the engine collaborators.
 */
/** The six zones that hold loose {@link CardInstance}s (battle area/breeding hold Permanents). */
export type CardZone = Zone.Deck | Zone.Hand | Zone.Security | Zone.Trash | Zone.EggDeck | Zone.Delay;
/**
 * Told when a card lands in a loose zone, so per-viewer visibility can be updated at the
 * moment of the move instead of by re-walking the whole state before every patch.
 *
 * Why a port rather than a direct call: this module is pure state mutation and must not
 * know about rooms, clients or StateViews (the same reason `OverflowMemoryPort` and
 * `EventPort` above are ports). `AegisRoom` installs the real implementation; every other
 * caller — unit tests, setup code, the bot — leaves it unset and the notification is a no-op.
 *
 * Insert-only by design. A view that already knows a card keeps knowing it (`unlockInto` is
 * add-only and `StateView` never forgets), and that memory is exactly what lets the encoder
 * emit the DELETE when the card leaves. So removals need no notification; only arrivals do.
 * The one exception is an arrival where a viewer may not read the card: the room releases
 * that view's memory of it after the patch (`forgetWithheldCards`).
 */
export type VisibilityPort = (ownerSeat: Seat, zone: VisibilityZone, card: CardInstance) => void;
/**
 * Where a card can arrive, for visibility purposes. The loose zones plus the two places a
 * Permanent holds cards — a battle-area or breeding permanent's top card, digivolution stack
 * and linked cards are all public, so they are exposed to both seats.
 */
export type VisibilityZone = CardZone | Zone.BattleArea | Zone.Breeding;
/** Cards of a permanent are public; both seats see them (see `exposeCardInZone`). */
export declare function isPermanentZone(zone: VisibilityZone): boolean;
/** Install the visibility port for one seat. Call once per player when the match is wired up. */
export declare function installVisibilityPort(player: PlayerState, port: VisibilityPort): void;
/**
 * The shuffled piles whose contents nobody may read, their owner included: a player knows only
 * how many cards are in their deck and egg deck. Tagged HIDDEN_ZONE_VIEW_TAG in the schema,
 * which no StateView ever unlocks, so the arrays are encoded for no one.
 */
export declare function isHiddenZone(zone: VisibilityZone): boolean;
/**
 * The zones the owner may see but the opponent may not (PRIVATE_VIEW_TAG). Seeing the ZONE is
 * not the same as seeing the cards: the owner reads their own hand, but a face-down security
 * card keeps its identity withheld from them too — see `exposeCardInZone`.
 */
export declare function isOwnerPrivateZone(zone: VisibilityZone): boolean;
/** Where a card lands in an ordered zone. `security[0]`/`deck[0]` are the "top". */
export type ZonePosition = "top" | "bottom";
/** The card's trash arrival serial (0 when never stamped), or undefined when it is not in a trash. */
export declare function trashArrivalOf(state: GameState, instanceId: string): number | undefined;
/** Insert a card into a loose zone at the top or bottom (default bottom). */
export declare function insertCard(player: PlayerState, zone: CardZone, instance: CardInstance, position?: ZonePosition): void;
/** Remove the card at `index` from a loose zone; undefined when out of range. */
export declare function extractCardAt(player: PlayerState, zone: CardZone, index: number): CardInstance | undefined;
/** Remove a card from a loose zone by instance id; undefined when absent. */
export declare function extractCardById(player: PlayerState, zone: CardZone, instanceId: string): CardInstance | undefined;
/** Take the top card (index 0) off an ordered zone; undefined when empty. */
export declare function takeTop(player: PlayerState, zone: CardZone): CardInstance | undefined;
/** Take the bottom card off an ordered zone; undefined when empty. */
export declare function takeBottom(player: PlayerState, zone: CardZone): CardInstance | undefined;
/** Empty a loose zone, returning the removed cards in order. */
export declare function clearZone(player: PlayerState, zone: CardZone): CardInstance[];
/**
 * Replace a loose zone's contents with `instances` without swapping the ArraySchema
 * instance (Colyseus StateView tracking requires the same array — see setup.loadDeckInto).
 */
export declare function fillZone(player: PlayerState, zone: CardZone, instances: CardInstance[]): void;
/** Splice the first element with `instanceId` out of an array-like, returning it. */
export declare function spliceById(list: {
    findIndex(p: (c: CardInstance) => boolean): number;
    splice(i: number, n: number): CardInstance[];
}, instanceId: string): CardInstance | undefined;
/** Add a permanent to a seat's battle area. */
export declare function placePermanent(player: PlayerState, permanent: Permanent): void;
/**
 * Put a permanent into a seat's battle area at `index`. Rebuilds the array for the same
 * reason as `insertIntoSyncedArray`: a growing splice or unshift does not encode.
 */
export declare function placePermanentAt(player: PlayerState, permanent: Permanent, index: number): void;
/**
 * Put a permanent in (or clear) a seat's single breeding slot. The counterpart to
 * `placePermanent` for the raising area, and the other point where a permanent joins the
 * state tree — so it carries the same `adoptPermanent` announcement.
 */
export declare function setBreeding(player: PlayerState, permanent: Permanent | undefined): void;
/**
 * Replace a permanent's top card (a digivolve, or a promotion after the top is peeled off).
 * The displaced card is the caller's to place — this only writes the field.
 */
export declare function setTopCard(permanent: Permanent, card: CardInstance): void;
/** Add a card to the digivolution stack directly beneath the top card. */
export declare function pushOnStack(permanent: Permanent, card: CardInstance): void;
/** Add a card to the BOTTOM of the digivolution stack. */
export declare function unshiftOnStack(permanent: Permanent, card: CardInstance): void;
/** Take the card directly beneath the top card off the stack; undefined when the stack is empty. */
export declare function popFromStack(permanent: Permanent): CardInstance | undefined;
/** Remove the stack card at `index`; undefined when out of range. */
export declare function removeFromStackAt(permanent: Permanent, index: number): CardInstance | undefined;
/**
 * Replace the whole digivolution stack, bottom-first.
 *
 * Cleared and re-appended rather than spliced in place: a `splice` that inserts more than it
 * deletes throws, so a replacement that GROWS the stack (a reorder that also adds a card) is
 * not expressible as one splice — see {@link insertIntoSyncedArray}.
 */
export declare function replaceStack(permanent: Permanent, cards: readonly CardInstance[]): void;
/**
 * Attach a linked card (＜Link＞) to a permanent. Defaults to "top" — the front of the list,
 * which is where the ＜Link＞ primitive puts a newly linked card; scenario setup that lists
 * linked cards in board order passes "bottom" to keep the written order.
 */
export declare function linkCard(permanent: Permanent, card: CardInstance, position?: ZonePosition): void;
/**
 * Detach one linked card by instance id, leaving every other link in place; undefined when
 * absent. The removed card is the caller's to place (App Fusion pushes it onto the stack).
 */
export declare function extractLinkedById(permanent: Permanent, instanceId: string): CardInstance | undefined;
/**
 * Set (or clear) the Option card resolving between activation and resolution of its 1st [Main]
 * effect — §9-1-4's "in no area" slot on PlayerState. Public: the card was revealed to be used.
 */
export declare function setResolvingOption(player: PlayerState, card: CardInstance | undefined): void;
/**
 * Record that a used Option left `resolvingOption` for a real area — §9-1-5's placement
 * exception (into security, the battle area, the deck, a digivolution stack). That movement IS
 * the used Option's final routing, the role the trash step plays for every other Option, and the
 * client's Option dock closes on the `cardsMoved` that carries it. A route that does not mark it
 * leaves the dock holding the right-hand slot until its failsafe ceiling, with every centre-stage
 * cue queued behind it. Recorded at the one seam that claims the slot, so a new placement route
 * cannot forget to mark itself.
 */
export declare function noteRoutedUsedOption(state: GameState, instanceId: string): void;
/**
 * Stamp the routing marker onto the first `cardsMoved` carrying the claimed instance, and spend
 * it. Every other event passes through untouched.
 */
export declare function markRoutedUsedOption(state: GameState, event: ServerEvent): ServerEvent;
/** Remove the permanent at `index` from a seat's battle area; undefined when out of range. */
export declare function extractPermanentAt(player: PlayerState, index: number): Permanent | undefined;
/** Empty a seat's battle area, returning the removed permanents in order. */
export declare function clearBattleArea(player: PlayerState): Permanent[];
/**
 * Read/mutate helpers over the authoritative GameState that the combat modules
 * (and, later, other actions) need before the full effect-primitives layer
 * exists (card-module contract, item 3: implement inline against state
 * reads when a shared primitive is not yet available).
 *
 * Everything here is server-authoritative and free of presentation concerns. The
 * methods are deliberately small and side-effect-explicit so they are easy to
 * unit test and so the combat state machine reads like the source
 * documented behavior without the presentation component noise.
 */
/** Find a permanent in a single player's battle area or breeding slot, or undefined. */
export declare function findPermanentInPlayer(player: PlayerState, permanentId: string): Permanent | undefined;
/**
 * Find a permanent anywhere on the board — either player's battle area OR
 * breeding slot — by id, or undefined. The single shared lookup every
 * subsystem's local `permanentById`/`findPermanent` duplicate should route
 * through (see GameStateAccess.permanentById below).
 */
export declare function findPermanentInState(state: GameState, permanentId: string): Permanent | undefined;
/**
 * Process `<Overflow>` (Comprehensive Rules §4-18) for cards that just moved from the field,
 * or from under a card, to another area. Call this — and ONLY this — at a genuine leave: never
 * on a card entering the field (§4-18-3) or landing under a card (§4-18-4).
 *
 * Each Overflow ACE card among `cards` costs its OWNER (never `state.turnSeat`) its printed
 * overflow amount: the printed value is a positive magnitude ("Overflow -N) ... lose N
 * memory)"), so it is applied as a LOSS via `MemoryGauge.addMemoryForSeat(owner, -value, ...)`
 * — Overflow only ever takes memory away from the ACE's own controller, regardless of whose
 * turn it is. `memory` is optional so call sites that construct a `GameStateAccess` without a
 * gauge (most unit tests) simply skip Overflow rather than throwing.
 *
 * §4-18-5 (simultaneous instances): the turn player's instances are processed first (4-18-5-1),
 * then the non-turn player's (4-18-5-2) — `turnSeat` orders the batch that way. Because the
 * gauge clamps at MEMORY_MIN/MAX, cross-seat order can change the final value, so this ordering
 * is load-bearing, not cosmetic. WITHIN one player's own simultaneous instances, 4-18-5-1/5-2
 * grant that player a free choice of which to resolve first; the engine has no decision seam for
 * "pick one of your own pending Overflow instances" (unlike e.g. `runEvadeDecision`), so same-seat
 * ties are processed in a fixed (array) order instead of offering that choice — a knowingly
 * incomplete model of the free-choice sub-clause, not a magnitude/direction bug.
 */
export declare function applyOverflow(memory: OverflowMemoryPort | undefined, cards: readonly CardInstance[], turnSeat?: Seat): void;
export declare class GameStateAccess {
    private readonly state;
    private readonly memory?;
    private readonly emit?;
    constructor(state: GameState, memory?: OverflowMemoryPort | undefined, emit?: EventPort | undefined);
    get game(): GameState;
    /** The two seats are always 0 and 1; the opponent is the other one. */
    opponentOf(seat: Seat): Seat;
    player(seat: Seat): PlayerState;
    /** Find a permanent (in either player's battle area OR breeding slot) by id, or undefined. */
    permanentById(permanentId: string): Permanent | undefined;
    /** Locate which seat's battle area a permanent sits in (its controller). */
    controllerOf(permanent: Permanent): Seat;
    /**
     * Whether a permanent is currently a Digimon in a battle area. Mirrors the
     * combined source guards the effect runtime.IsPermanentExistsOnBattleArea +
     * Permanent.IsDigimon (face-up Digimon/DigiEgg). When a `reader` with
     * `grantedKinds` is supplied, a Tamer permanent granted Digimon kind via a
     * continuous KindGrant is also recognized as a Digimon for combat/legality
     * purposes (HARD-01).
     */
    isBattleAreaDigimon(permanent: Permanent | undefined, reader?: {
        grantedKinds?(permanentId: string): CardKind[];
    }): boolean;
    /** A face-up CardInstance whose definition is a Digimon (or DigiEgg). */
    isDigimonCard(card: CardInstance): boolean;
    suspend(permanent: Permanent): void;
    unsuspend(permanent: Permanent): void;
    /**
     * Remove a permanent from its controller's battle area OR breeding slot and move its top
     * card, digivolution stack, and linked cards to their canonical owner zones, WITHOUT processing
     * <Overflow> — the caller applies Overflow itself. Factored out of {@link deletePermanent}
     * so a caller deleting SEVERAL permanents in one simultaneous action (e.g. `primitives.ts`'s
     * `deletePermanent`) can collect every leaving card across the whole batch first and apply
     * Overflow ONCE, turn-player-first (CR §4-18-5), instead of once per permanent in whatever
     * order the batch happens to be processed. Returns the leaving `CardInstance`s (not yet
     * Overflow-charged) so the caller can batch them, together with the field zone they left
     * so the narration can tell a battle-area deletion from a breeding one.
     */
    private moveDeletedPermanentCards;
    /**
     * Narrate a deletion as one `cardsMoved` per origin zone across the whole batch. Grouping
     * here rather than per permanent keeps a simultaneous deletion in one event, with each
     * deleted permanent's identity available to the client. Every
     * deletion path in the engine — a battle death, a rule process, an effect — moves its cards
     * through this class, so callers add no `cardsMoved` of their own.
     */
    private narrateDeletion;
    /**
     * Remove a permanent from its controller's battle area OR breeding slot (CR §3-4-4: the
     * field is divided into the breeding area and the battle area), sending every non-token card
     * to its owner's trash.
     * Mirrors the net
     * effect of rule implementation.Destroy for the core loop (deletion timing/replacement
     * effects are layered in by later subsystems).
     *
     * Returns the instance ids that left the permanent so callers can process the deletion result.
     */
    deletePermanent(permanentId: string, options?: {
        byBattle?: boolean;
    }): string[];
    /**
     * Delete several permanents as ONE simultaneous action (CR §4-18-5: "when multiple
     * instances of <Overflow> are processed simultaneously..."). Moves every permanent's cards
     * to their canonical zones first, then applies <Overflow> ONCE over the combined set, sorted turn-player-
     * first — as opposed to calling {@link deletePermanent} once per id, which would apply each
     * permanent's Overflow immediately in caller-supplied order and could cross the turn-player/
     * non-turn-player boundary in the wrong direction, changing the clamped result (the memory
     * gauge clamps at ±10). Returns each permanent id's moved instance ids (empty for an id that
     * was not found / already off the field), in the SAME order as `permanentIds`.
     */
    deletePermanentsBatched(permanentIds: readonly string[], turnEndDeletion?: {
        sourceCardId: string;
        deletedCardId: string;
    }): string[][];
    /**
     * Move the top security card (index 0) of `seat` to that player's trash and
     * return it. Undefined when the security stack is empty. This is the minimal
     * security movement combat needs; full security resolution (Security effects,
     * OnSecurityCheck triggers, multi-card Strike) is the security-and-win-check
     * subsystem.
     */
    flipTopSecurityToTrash(seat: Seat): CardInstance | undefined;
    securityCount(seat: Seat): number;
    /** All battle-area permanents controlled by `seat`. */
    battleAreaPermanents(seat: Seat): Permanent[];
    zoneOfPermanent(permanent: Permanent): Zone;
}
export {};
//# sourceMappingURL=access.d.ts.map