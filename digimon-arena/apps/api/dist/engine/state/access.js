import { CardKind, Zone, getCardDefinition, isTokenDefinition, } from "@aegis/shared";
import { fieldRevision } from "#api/engine/state/fieldRevision";
/**
 * Per-match storage for the visibility port, hung off the PlayerState rather than kept in a
 * module-level variable so concurrent matches (and parallel test files) never share it.
 */
const VISIBILITY_PORT = Symbol.for("aegis.visibilityPort");
/** Cards of a permanent are public; both seats see them (see `exposeCardInZone`). */
export function isPermanentZone(zone) {
    return zone === Zone.BattleArea || zone === Zone.Breeding;
}
/** Install the visibility port for one seat. Call once per player when the match is wired up. */
export function installVisibilityPort(player, port) {
    player[VISIBILITY_PORT] = port;
    for (const permanent of player.battleArea)
        permanent[VISIBILITY_PORT] = port;
    if (player.breeding !== undefined)
        player.breeding[VISIBILITY_PORT] = port;
}
/** Notify the installed port, if any, that `card` just landed in `zone`. */
function notifyCardEntered(player, zone, card) {
    player[VISIBILITY_PORT]?.(player.seat, zone, card);
}
/**
 * Carry the port from a seat onto a permanent as it is attached to the state.
 *
 * A Permanent is built detached — `topCard` and `stack` are written before it is placed — so
 * its cards cannot be exposed at the moment they are assigned; `StateView.add` rejects an
 * instance that is not in the state tree yet. The attach points (`placePermanent`,
 * `setBreeding`) are where the permanent joins the tree, so they both stamp the port onto it
 * and announce every card it already holds. Later in-place edits then read the port back off
 * the permanent, which is how the mutators below reach it without being handed a PlayerState.
 */
function adoptPermanent(player, permanent) {
    const port = player[VISIBILITY_PORT];
    if (port === undefined)
        return;
    permanent[VISIBILITY_PORT] = port;
    const zone = permanent.inBreeding ? Zone.Breeding : Zone.BattleArea;
    if (permanent.topCard !== undefined)
        port(player.seat, zone, permanent.topCard);
    for (const card of permanent.stack)
        port(player.seat, zone, card);
    for (const card of permanent.linked)
        port(player.seat, zone, card);
}
/** Announce one card added to an already-attached permanent. */
function notifyPermanentCard(permanent, card) {
    const zone = permanent.inBreeding ? Zone.Breeding : Zone.BattleArea;
    permanent[VISIBILITY_PORT]?.(permanent.controllerSeat, zone, card);
}
/**
 * The shuffled piles whose contents nobody may read, their owner included: a player knows only
 * how many cards are in their deck and egg deck. Tagged HIDDEN_ZONE_VIEW_TAG in the schema,
 * which no StateView ever unlocks, so the arrays are encoded for no one.
 */
export function isHiddenZone(zone) {
    return zone === Zone.Deck || zone === Zone.EggDeck;
}
/**
 * The zones the owner may see but the opponent may not (PRIVATE_VIEW_TAG). Seeing the ZONE is
 * not the same as seeing the cards: the owner reads their own hand, but a face-down security
 * card keeps its identity withheld from them too — see `exposeCardInZone`.
 */
export function isOwnerPrivateZone(zone) {
    return zone === Zone.Hand || zone === Zone.Security;
}
/** Resolve a {@link CardZone} to its backing array, mapping Zone.Delay to the `delayZone` field. */
function zoneArrayOf(player, zone) {
    switch (zone) {
        case Zone.Deck:
            return player.deck;
        case Zone.Hand:
            return player.hand;
        case Zone.Security:
            return player.security;
        case Zone.Trash:
            return player.trash;
        case Zone.EggDeck:
            return player.eggDeck;
        case Zone.Delay:
            return player.delayZone;
    }
}
/**
 * Insert `card` into a synchronized array at `index`, rebuilding the array.
 *
 * NEVER use `ArraySchema#unshift` (or a growing `splice`) to insert into synchronized state.
 * @colyseus/schema 3.0.76's `unshift` shifts the change indexes but never calls `setParent` on
 * the items it inserts, so the client decodes an identity-less placeholder where the card
 * should be — a blank card carrying no instanceId and no cardId — and the entries around it
 * end up reordered or dropped. Four such inserts in one patch (a Digimon taking 4 bottom
 * digivolution cards) leave the client with a stack of blank look-alike slots; a later
 * removal from that array can then delete the wrong entries. A growing `splice` is not the
 * alternative: it throws ("insertCount must be equal or lower than deleteCount").
 *
 * Appends and deletions DO encode correctly, so an insertion is expressed as: clear
 * the array, then re-append the new order. A tail-only splice followed by appends
 * preserves stale index operations when one material has already moved into the
 * stack in this same patch: the server holds [second, first] but a StateView client
 * decodes [second, second]. `clear` discards those pending index operations.
 * `notify` runs for every card the rebuild re-attaches, not just the new one — a
 * card that left the state tree needs its view exposure (and its detached child-schema
 * repair) redone before the next encode.
 */
function insertIntoSyncedArray(arr, card, index, notify) {
    const existing = Array.from(arr);
    const ordered = [...existing.slice(0, index), card, ...existing.slice(index)];
    arr.clear();
    for (const attached of ordered) {
        arr.push(attached);
        notify(attached);
    }
}
/**
 * A serial stamped on every entry into a trash. A card that leaves the trash and comes back is a
 * different card to the rules (KB Q5160, Q6396), but keeps its instance id, so a pending effect
 * compares serials to tell whether its card stayed in the trash since it triggered.
 */
const trashArrivals = new WeakMap();
let lastTrashArrival = 0;
/** The card's trash arrival serial (0 when never stamped), or undefined when it is not in a trash. */
export function trashArrivalOf(state, instanceId) {
    for (const owner of state.players) {
        const card = owner?.trash.find((candidate) => candidate.instanceId === instanceId);
        if (card !== undefined)
            return trashArrivals.get(card) ?? 0;
    }
    return undefined;
}
/** Insert a card into a loose zone at the top or bottom (default bottom). */
export function insertCard(player, zone, instance, position = "bottom") {
    instance.trashOriginCardId = "";
    if (zone === Zone.Trash) {
        // CR §3-6-3: trash is public. Reveal before attachment notifies either player's view.
        instance.faceUp = true;
        trashArrivals.set(instance, ++lastTrashArrival);
    }
    const arr = zoneArrayOf(player, zone);
    if (position === "top") {
        insertIntoSyncedArray(arr, instance, 0, (card) => notifyCardEntered(player, zone, card));
        return;
    }
    arr.push(instance);
    notifyCardEntered(player, zone, instance);
}
function clearTrashOrigin(card, zone) {
    if (card && zone === Zone.Trash)
        card.trashOriginCardId = "";
    return card;
}
/** Remove the card at `index` from a loose zone; undefined when out of range. */
export function extractCardAt(player, zone, index) {
    if (index < 0)
        return undefined;
    return clearTrashOrigin(zoneArrayOf(player, zone).splice(index, 1)[0], zone);
}
/** Remove a card from a loose zone by instance id; undefined when absent. */
export function extractCardById(player, zone, instanceId) {
    const arr = zoneArrayOf(player, zone);
    const index = arr.findIndex((card) => card.instanceId === instanceId);
    if (index === -1)
        return undefined;
    return clearTrashOrigin(arr.splice(index, 1)[0], zone);
}
/** Take the top card (index 0) off an ordered zone; undefined when empty. */
export function takeTop(player, zone) {
    return clearTrashOrigin(zoneArrayOf(player, zone).shift(), zone);
}
/** Take the bottom card off an ordered zone; undefined when empty. */
export function takeBottom(player, zone) {
    return clearTrashOrigin(zoneArrayOf(player, zone).pop(), zone);
}
/** Empty a loose zone, returning the removed cards in order. */
export function clearZone(player, zone) {
    const arr = zoneArrayOf(player, zone);
    const removed = arr.splice(0, arr.length);
    for (const card of removed)
        clearTrashOrigin(card, zone);
    return removed;
}
/**
 * Replace a loose zone's contents with `instances` without swapping the ArraySchema
 * instance (Colyseus StateView tracking requires the same array — see setup.loadDeckInto).
 */
export function fillZone(player, zone, instances) {
    const arr = zoneArrayOf(player, zone);
    arr.splice(0, arr.length);
    for (const instance of instances)
        arr.push(instance);
    // Notified after every push: `notifyCardEntered` leads to `StateView.add`, which rejects an
    // instance that is not yet attached to the state tree.
    for (const instance of instances)
        notifyCardEntered(player, zone, instance);
}
/** Splice the first element with `instanceId` out of an array-like, returning it. */
export function spliceById(list, instanceId) {
    const index = list.findIndex((c) => c.instanceId === instanceId);
    if (index < 0)
        return undefined;
    fieldRevision.bump();
    return list.splice(index, 1)[0];
}
/** Add a permanent to a seat's battle area. */
export function placePermanent(player, permanent) {
    player.battleArea.push(permanent);
    fieldRevision.bump();
    adoptPermanent(player, permanent);
}
/**
 * Put a permanent into a seat's battle area at `index`. Rebuilds the array for the same
 * reason as `insertIntoSyncedArray`: a growing splice or unshift does not encode.
 */
export function placePermanentAt(player, permanent, index) {
    const ordered = Array.from(player.battleArea).toSpliced(index, 0, permanent);
    player.battleArea.clear();
    fieldRevision.bump();
    for (const entry of ordered) {
        player.battleArea.push(entry);
        adoptPermanent(player, entry);
    }
}
/**
 * Put a permanent in (or clear) a seat's single breeding slot. The counterpart to
 * `placePermanent` for the raising area, and the other point where a permanent joins the
 * state tree — so it carries the same `adoptPermanent` announcement.
 */
export function setBreeding(player, permanent) {
    player.breeding = permanent;
    fieldRevision.bump();
    if (permanent !== undefined)
        adoptPermanent(player, permanent);
}
/**
 * Cards that were placed face down under a card (CR §4-7-9: no card information). Leaving the
 * stack reveals them in the trash before `applyOverflow` runs, so their facing at placement is
 * the only reliable record. Every placement primitive below refreshes it.
 */
const faceDownSources = new WeakSet();
function recordSourceFacing(card) {
    if (card.faceUp)
        faceDownSources.delete(card);
    else
        faceDownSources.add(card);
}
/**
 * Replace a permanent's top card (a digivolve, or a promotion after the top is peeled off).
 * The displaced card is the caller's to place — this only writes the field.
 */
export function setTopCard(permanent, card) {
    if (card.faceUp) {
        faceDownSources.delete(card);
    }
    permanent.topCard = card;
    fieldRevision.bump();
    notifyPermanentCard(permanent, card);
}
/** Add a card to the digivolution stack directly beneath the top card. */
export function pushOnStack(permanent, card) {
    recordSourceFacing(card);
    permanent.stack.push(card);
    fieldRevision.bump();
    notifyPermanentCard(permanent, card);
}
/** Add a card to the BOTTOM of the digivolution stack. */
export function unshiftOnStack(permanent, card) {
    recordSourceFacing(card);
    fieldRevision.bump();
    insertIntoSyncedArray(permanent.stack, card, 0, (inserted) => notifyPermanentCard(permanent, inserted));
}
/** Take the card directly beneath the top card off the stack; undefined when the stack is empty. */
export function popFromStack(permanent) {
    fieldRevision.bump();
    return permanent.stack.pop();
}
/** Remove the stack card at `index`; undefined when out of range. */
export function removeFromStackAt(permanent, index) {
    if (index < 0)
        return undefined;
    fieldRevision.bump();
    return permanent.stack.splice(index, 1)[0];
}
/**
 * Replace the whole digivolution stack, bottom-first.
 *
 * Cleared and re-appended rather than spliced in place: a `splice` that inserts more than it
 * deletes throws, so a replacement that GROWS the stack (a reorder that also adds a card) is
 * not expressible as one splice — see {@link insertIntoSyncedArray}.
 */
export function replaceStack(permanent, cards) {
    permanent.stack.splice(0, permanent.stack.length);
    fieldRevision.bump();
    for (const card of cards) {
        recordSourceFacing(card);
        permanent.stack.push(card);
        notifyPermanentCard(permanent, card);
    }
}
/**
 * Attach a linked card (＜Link＞) to a permanent. Defaults to "top" — the front of the list,
 * which is where the ＜Link＞ primitive puts a newly linked card; scenario setup that lists
 * linked cards in board order passes "bottom" to keep the written order.
 */
export function linkCard(permanent, card, position = "top") {
    recordSourceFacing(card);
    fieldRevision.bump();
    if (position === "top") {
        insertIntoSyncedArray(permanent.linked, card, 0, (inserted) => notifyPermanentCard(permanent, inserted));
        return;
    }
    permanent.linked.push(card);
    notifyPermanentCard(permanent, card);
}
/**
 * Detach one linked card by instance id, leaving every other link in place; undefined when
 * absent. The removed card is the caller's to place (App Fusion pushes it onto the stack).
 */
export function extractLinkedById(permanent, instanceId) {
    const index = permanent.linked.findIndex((card) => card.instanceId === instanceId);
    if (index === -1)
        return undefined;
    fieldRevision.bump();
    return permanent.linked.splice(index, 1)[0];
}
/**
 * Set (or clear) the Option card resolving between activation and resolution of its 1st [Main]
 * effect — §9-1-4's "in no area" slot on PlayerState. Public: the card was revealed to be used.
 */
export function setResolvingOption(player, card) {
    player.resolvingOption = card;
    if (card !== undefined)
        player[VISIBILITY_PORT]?.(player.seat, Zone.BattleArea, card);
}
/**
 * The used Option whose own effect just moved it out of §9-1-4's no-area slot, per game state.
 * See {@link noteRoutedUsedOption} for why the marker exists and how it is spent.
 */
const routedUsedOptions = new WeakMap();
/**
 * Record that a used Option left `resolvingOption` for a real area — §9-1-5's placement
 * exception (into security, the battle area, the deck, a digivolution stack). That movement IS
 * the used Option's final routing, the role the trash step plays for every other Option, and the
 * client's Option dock closes on the `cardsMoved` that carries it. A route that does not mark it
 * leaves the dock holding the right-hand slot until its failsafe ceiling, with every centre-stage
 * cue queued behind it. Recorded at the one seam that claims the slot, so a new placement route
 * cannot forget to mark itself.
 */
export function noteRoutedUsedOption(state, instanceId) {
    routedUsedOptions.set(state, instanceId);
}
/**
 * Stamp the routing marker onto the first `cardsMoved` carrying the claimed instance, and spend
 * it. Every other event passes through untouched.
 */
export function markRoutedUsedOption(state, event) {
    if (event.kind !== "cardsMoved")
        return event;
    const routed = routedUsedOptions.get(state);
    if (routed === undefined || !event.instanceIds.includes(routed))
        return event;
    routedUsedOptions.delete(state);
    return event.optionUsed === true ? event : { ...event, optionUsed: true };
}
/** Remove the permanent at `index` from a seat's battle area; undefined when out of range. */
export function extractPermanentAt(player, index) {
    if (index < 0)
        return undefined;
    fieldRevision.bump();
    return player.battleArea.splice(index, 1)[0];
}
/** Empty a seat's battle area, returning the removed permanents in order. */
export function clearBattleArea(player) {
    fieldRevision.bump();
    return player.battleArea.splice(0, player.battleArea.length);
}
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
export function findPermanentInPlayer(player, permanentId) {
    for (const permanent of player.battleArea) {
        if (permanent.permanentId === permanentId) {
            return permanent;
        }
    }
    if (player.breeding !== undefined && player.breeding.permanentId === permanentId) {
        return player.breeding;
    }
    return undefined;
}
/**
 * Find a permanent anywhere on the board — either player's battle area OR
 * breeding slot — by id, or undefined. The single shared lookup every
 * subsystem's local `permanentById`/`findPermanent` duplicate should route
 * through (see GameStateAccess.permanentById below).
 */
export function findPermanentInState(state, permanentId) {
    for (const player of state.players) {
        const found = findPermanentInPlayer(player, permanentId);
        if (found !== undefined) {
            return found;
        }
    }
    return undefined;
}
/**
 * `<Overflow>`'s per-card memory value (Comprehensive Rules §4-18-1): the ACE Digimon's
 * printed overflow amount, or undefined for a card that isn't an Overflow ACE or that left
 * from under a card face down (CR §4-7-9: no card information to reference). Reads the
 * static card definition, never the moving `CardInstance` (Overflow is a printed rule, not
 * per-instance state).
 */
function overflowValueOf(card) {
    if (faceDownSources.has(card))
        return undefined;
    const def = getCardDefinition(card.cardId);
    return def?.isAce === true ? def.overflowMemory : undefined;
}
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
export function applyOverflow(memory, cards, turnSeat) {
    if (memory === undefined)
        return;
    const ordered = turnSeat === undefined
        ? cards
        : [...cards].sort((a, b) => Number(b.ownerSeat === turnSeat) - Number(a.ownerSeat === turnSeat));
    for (const card of ordered) {
        const value = overflowValueOf(card);
        if (value === undefined || value === 0)
            continue;
        // Charges `card.ownerSeat`. §4-11-2 defines the rules' "owner" as the CONTROLLER
        // ("the player that is currently using that card"), not deck-owner. The engine has no
        // control-changing effect today (`controllerSeat` is assigned once at creation), so
        // ownerSeat and controllerSeat always coincide; this only diverges if one is ever added.
        memory.addMemoryForSeat(card.ownerSeat, -value, "overflow");
    }
}
export class GameStateAccess {
    constructor(state, memory, emit) {
        this.state = state;
        this.memory = memory;
        this.emit = emit;
    }
    get game() {
        return this.state;
    }
    /** The two seats are always 0 and 1; the opponent is the other one. */
    opponentOf(seat) {
        return (seat === 0 ? 1 : 0);
    }
    player(seat) {
        const player = this.state.players[seat];
        if (player === undefined) {
            throw new Error(`No player seated at ${seat}`);
        }
        return player;
    }
    /** Find a permanent (in either player's battle area OR breeding slot) by id, or undefined. */
    permanentById(permanentId) {
        return findPermanentInState(this.state, permanentId);
    }
    /** Locate which seat's battle area a permanent sits in (its controller). */
    controllerOf(permanent) {
        return permanent.controllerSeat;
    }
    /**
     * Whether a permanent is currently a Digimon in a battle area. Mirrors the
     * combined source guards the effect runtime.IsPermanentExistsOnBattleArea +
     * Permanent.IsDigimon (face-up Digimon/DigiEgg). When a `reader` with
     * `grantedKinds` is supplied, a Tamer permanent granted Digimon kind via a
     * continuous KindGrant is also recognized as a Digimon for combat/legality
     * purposes (HARD-01).
     */
    isBattleAreaDigimon(permanent, reader) {
        if (permanent === undefined || permanent.topCard === undefined) {
            return false;
        }
        if (this.permanentById(permanent.permanentId) === undefined) {
            return false; // not (or no longer) on a battle area
        }
        if (permanent.inBreeding) {
            return false;
        }
        if (this.isDigimonCard(permanent.topCard))
            return true;
        // Continuous "treat as Digimon" grant: when a KindGrant confers Digimon kind
        // onto a non-Digimon permanent (e.g., Tamer), the effective kind makes it a
        // Digimon for combat/legality purposes (HARD-01).
        if (reader?.grantedKinds) {
            const granted = reader.grantedKinds(permanent.permanentId);
            if (granted.includes(CardKind.Digimon) || granted.includes(CardKind.DigiEgg))
                return true;
        }
        return false;
    }
    /** A face-up CardInstance whose definition is a Digimon (or DigiEgg). */
    isDigimonCard(card) {
        if (!card.faceUp) {
            return false;
        }
        const def = getCardDefinition(card.cardId);
        if (def === undefined) {
            return false;
        }
        return def.kinds.includes(CardKind.Digimon) || def.kinds.includes(CardKind.DigiEgg);
    }
    suspend(permanent) {
        permanent.isSuspended = true;
    }
    unsuspend(permanent) {
        permanent.isSuspended = false;
    }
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
    moveDeletedPermanentCards(permanentId) {
        for (const player of this.state.players) {
            const index = player.battleArea.findIndex((p) => p.permanentId === permanentId);
            const permanent = index >= 0 ? player.battleArea[index] : undefined;
            const inBreeding = permanent === undefined && player.breeding?.permanentId === permanentId;
            const target = permanent ?? (inBreeding ? player.breeding : undefined);
            if (target === undefined) {
                continue;
            }
            const cards = [...target.stack, ...(target.topCard ? [target.topCard] : []), ...target.linked];
            for (const card of cards) {
                // CR §4-20-5: a token leaving the field is removed from the game instead of trashed —
                // dropping it here (inserting into no zone) is that removal; every other leaving card
                // still routes to its owner's trash.
                const def = getCardDefinition(card.cardId);
                if (def !== undefined && isTokenDefinition(def)) {
                    continue;
                }
                // CR §4-15-1/§4-16-1: deletion trashes every non-token card carried by the
                // permanent. The Digi-Egg redirect in §3-1-3-9 applies only when a Digi-Egg
                // would enter a private area; trash is a public area.
                insertCard(this.player(card.ownerSeat), Zone.Trash, card);
            }
            if (inBreeding) {
                player.breeding = undefined;
                fieldRevision.bump();
            }
            else {
                extractPermanentAt(player, index);
            }
            return {
                cards,
                from: inBreeding ? Zone.Breeding : Zone.BattleArea,
                ...(target.topCard
                    ? {
                        deletedPermanent: {
                            permanentId: target.permanentId,
                            instanceId: target.topCard.instanceId,
                            cardId: target.topCard.cardId,
                            ...(target.topCard.artId ? { artId: target.topCard.artId } : {}),
                            seat: target.controllerSeat,
                        },
                    }
                    : {}),
            };
        }
        return { cards: [], from: Zone.BattleArea };
    }
    /**
     * Narrate a deletion as one `cardsMoved` per origin zone across the whole batch. Grouping
     * here rather than per permanent keeps a simultaneous deletion in one event, with each
     * deleted permanent's identity available to the client. Every
     * deletion path in the engine — a battle death, a rule process, an effect — moves its cards
     * through this class, so callers add no `cardsMoved` of their own.
     */
    narrateDeletion(moves, turnEndDeletion, byBattle) {
        if (this.emit === undefined)
            return;
        for (const from of [Zone.BattleArea, Zone.Breeding]) {
            const deletedPermanents = moves
                .filter((move) => move.from === from && move.cards.length > 0)
                .flatMap((move) => (move.deletedPermanent ? [move.deletedPermanent] : []));
            const trashedInstanceIds = moves
                .filter((move) => move.from === from)
                .flatMap((move) => move.cards.map((card) => card.instanceId));
            if (trashedInstanceIds.length > 0)
                this.emit({
                    kind: "cardsMoved",
                    instanceIds: trashedInstanceIds,
                    from,
                    to: Zone.Trash,
                    ...(deletedPermanents.length > 0 ? { deletedPermanents } : {}),
                    ...(turnEndDeletion ? { turnEndDeletion } : {}),
                    ...(byBattle && deletedPermanents.length > 0 ? { battleDeletion: true } : {}),
                });
        }
    }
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
    deletePermanent(permanentId, options) {
        const move = this.moveDeletedPermanentCards(permanentId);
        const cards = move.cards;
        // <Overflow> (CR §4-18): every card here just left the field (topCard), or left from
        // under a card (stack/linked), for the trash — a genuine leave. This is the single
        // chokepoint for every SINGLE-permanent deletion (combat, security-check, rule, and
        // effect-driven mostly route through this method), so it is the complete deletion-side
        // <Overflow> seam for a one-at-a-time delete. A caller deleting several permanents in one
        // simultaneous batch should use {@link deletePermanentsBatched} instead, so Overflow is
        // sorted turn-player-first ONCE across the whole batch (CR §4-18-5) rather than once per
        // permanent in call order.
        applyOverflow(this.memory, cards, this.state.turnSeat);
        this.narrateDeletion([move], undefined, options?.byBattle);
        return cards.map((c) => c.instanceId);
    }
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
    deletePermanentsBatched(permanentIds, turnEndDeletion) {
        const perPermanent = permanentIds.map((id) => this.moveDeletedPermanentCards(id));
        const allCards = perPermanent.flatMap((move) => move.cards);
        applyOverflow(this.memory, allCards, this.state.turnSeat);
        this.narrateDeletion(perPermanent, turnEndDeletion);
        return perPermanent.map((move) => move.cards.map((c) => c.instanceId));
    }
    /**
     * Move the top security card (index 0) of `seat` to that player's trash and
     * return it. Undefined when the security stack is empty. This is the minimal
     * security movement combat needs; full security resolution (Security effects,
     * OnSecurityCheck triggers, multi-card Strike) is the security-and-win-check
     * subsystem.
     */
    flipTopSecurityToTrash(seat) {
        const player = this.player(seat);
        const card = takeTop(player, Zone.Security);
        if (card === undefined) {
            return undefined;
        }
        card.faceUp = true;
        insertCard(player, Zone.Trash, card);
        return card;
    }
    securityCount(seat) {
        return this.player(seat).security.length;
    }
    /** All battle-area permanents controlled by `seat`. */
    battleAreaPermanents(seat) {
        return [...this.player(seat).battleArea];
    }
    zoneOfPermanent(permanent) {
        return permanent.inBreeding ? Zone.Breeding : Zone.BattleArea;
    }
}
