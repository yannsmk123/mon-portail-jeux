var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Schema, ArraySchema, type, view } from "@colyseus/schema";
import { CardInstance } from "./CardInstance.js";
import { Permanent } from "./Permanent.js";
import { PRIVATE_VIEW_TAG, PLAYER_IDENTITY_VIEW_TAG } from "./viewTags.js";
export { PRIVATE_VIEW_TAG } from "./viewTags.js";
/**
 * View tag marking a PlayerState field as private to its owner. Fields tagged with
 * it are withheld from every Colyseus StateView by default and only encoded for a
 * view that explicitly added THIS player's PlayerState with this tag (see
 * engine/state/visibility.ts on the server). A single shared tag is sufficient
 * because Colyseus scopes the reveal to the specific object passed to
 * `StateView.add(player, PRIVATE_VIEW_TAG)`, so seat 0's view never unlocks seat
 * 1's private fields. Tag value 0 is intentional and distinct from Colyseus'
 * DEFAULT_VIEW_TAG (-1).
 */
/**
 * View tag for the zones NOBODY may read the contents of — not even their owner. The deck and
 * egg deck are shuffled, hidden piles: under the Comprehensive Rules a player knows only how
 * many cards are in them, and the ordering is secret until a card is drawn or an effect reveals
 * it.
 *
 * No StateView ever adds a PlayerState with this tag, which is the point: a `@view`-tagged
 * field is withheld from every view that has not explicitly unlocked it, so tagging with a
 * never-granted tag means the field is never encoded for anyone. The public sizes travel in
 * `deckCount` / `eggDeckCount` instead, and effects that legitimately reveal deck cards send
 * the identities in the decision payload (`DecisionRequest.options.visibleCards`), never by
 * exposing the zone.
 *
 * Before this existed both fields shared PRIVATE_VIEW_TAG with hand and security, so unlocking
 * a seat's own hand also shipped that seat its entire deck in draw order — readable from
 * devtools or a patched client, and decisive information in a game whose whole tension is not
 * knowing what you will draw.
 */
export const HIDDEN_ZONE_VIEW_TAG = 8;
/**
 * Public, position-preserving projection of one security slot. Hidden cards deliberately
 * carry no instance or card identity; face-up cards publish only the data the board renders.
 */
export class SecurityCardView extends Schema {
    constructor() {
        super(...arguments);
        this.instanceId = "";
        this.cardId = "";
        this.artId = "";
        this.faceUp = false;
    }
}
__decorate([
    type("string")
], SecurityCardView.prototype, "instanceId", void 0);
__decorate([
    type("string")
], SecurityCardView.prototype, "cardId", void 0);
__decorate([
    type("string")
], SecurityCardView.prototype, "artId", void 0);
__decorate([
    type("boolean")
], SecurityCardView.prototype, "faceUp", void 0);
/**
 * Every zone the analysis enumerated (deck, hand, battle area, security, trash,
 * breeding, egg deck) plus per-player flags. Mirrors documented behavior. Memory is global
 * on GameState, not per-player.
 */
export class PlayerState extends Schema {
    constructor() {
        super(...arguments);
        this.displayName = "";
        /** A Digimon World portrait id, or "" for none (bots, and players who never picked one). */
        this.avatarId = "";
        this.sessionId = "";
        // Hidden zones. A field tagged with @view is withheld in full from every viewer that has
        // not unlocked this PlayerState with the tag, so a viewer without it sees neither the items
        // NOR the array length. The public per-zone counts the UI needs are mirrored separately
        // below (see *Count fields and syncPublicCounts in engine/state/visibility.ts).
        //
        // Two different tags, because "hidden" means two different things. Deck and egg deck are
        // secret from EVERYONE including their owner (HIDDEN_ZONE_VIEW_TAG is never granted).
        // Hand and security are secret from the OPPONENT only, so the owner's view unlocks them
        // with PRIVATE_VIEW_TAG — but note that unlocking the security ARRAY is not the same as
        // revealing the cards in it: identity lives behind CARD_ID_VIEW_TAG on CardInstance, and
        // engine/state/visibility.ts grants that only for a face-up security card.
        this.deck = new ArraySchema();
        this.eggDeck = new ArraySchema();
        this.hand = new ArraySchema();
        // security is private by default; securityView publishes a position-preserving projection
        // with identities populated only for face-up cards (engine/state/visibility.ts).
        this.security = new ArraySchema(); // [0] = top of stack
        // Public counts mirroring the sizes of the private zones above. These ARE synced
        // to every viewer (no @view tag) so opponents can render "deck: 37 / hand: 5 /
        // security: 5" without learning card identities. The engine is the single writer;
        // syncPublicCounts(state) recomputes them from the arrays (engine owns when).
        this.deckCount = 0;
        this.eggDeckCount = 0;
        this.handCount = 0;
        this.securityCount = 0;
        this.securityView = new ArraySchema();
        /** Net effect modifier for this player's Security Digimon, public to all viewers. */
        this.securityDpDelta = 0;
        /** Active player-wide field rules, public even while the field is empty. */
        this.fieldEffectsJson = "[]";
        // Public zones.
        this.battleArea = new ArraySchema();
        this.trash = new ArraySchema();
        /**
         * Face-down Delay Option cards waiting to activate (Comprehensive Rules §16-17).
         * Cards are faceDown; the opponent sees only the count.
         */
        this.delayZone = new ArraySchema();
        this.connected = true;
        this.hasMulliganed = false;
        this.lost = false; // set by security-and-win-check / deck-out / surrender
        this.botPersonaId = "";
        this.hideIdentityFromSpectators = false;
        this.spectatorNamesJson = "[]";
        this.anonymousSpectatorCount = 0;
        this.manualInspectionJson = "[]";
        this.equippedRankedTier = "";
        this.avatarUrl = "";
    }
}
__decorate([
    type("uint8")
], PlayerState.prototype, "seat", void 0);
__decorate([
    view(PLAYER_IDENTITY_VIEW_TAG),
    type("string")
], PlayerState.prototype, "displayName", void 0);
__decorate([
    view(PLAYER_IDENTITY_VIEW_TAG),
    type("string")
], PlayerState.prototype, "avatarId", void 0);
__decorate([
    view(PLAYER_IDENTITY_VIEW_TAG),
    type("string")
], PlayerState.prototype, "sessionId", void 0);
__decorate([
    view(HIDDEN_ZONE_VIEW_TAG),
    type([CardInstance])
], PlayerState.prototype, "deck", void 0);
__decorate([
    view(HIDDEN_ZONE_VIEW_TAG),
    type([CardInstance])
], PlayerState.prototype, "eggDeck", void 0);
__decorate([
    view(PRIVATE_VIEW_TAG),
    type([CardInstance])
], PlayerState.prototype, "hand", void 0);
__decorate([
    view(PRIVATE_VIEW_TAG),
    type([CardInstance])
], PlayerState.prototype, "security", void 0);
__decorate([
    type("uint16")
], PlayerState.prototype, "deckCount", void 0);
__decorate([
    type("uint16")
], PlayerState.prototype, "eggDeckCount", void 0);
__decorate([
    type("uint16")
], PlayerState.prototype, "handCount", void 0);
__decorate([
    type("uint16")
], PlayerState.prototype, "securityCount", void 0);
__decorate([
    type([SecurityCardView])
], PlayerState.prototype, "securityView", void 0);
__decorate([
    type("int32")
], PlayerState.prototype, "securityDpDelta", void 0);
__decorate([
    type("string")
], PlayerState.prototype, "fieldEffectsJson", void 0);
__decorate([
    type([Permanent])
], PlayerState.prototype, "battleArea", void 0);
__decorate([
    type(Permanent)
], PlayerState.prototype, "breeding", void 0);
__decorate([
    type([CardInstance])
], PlayerState.prototype, "trash", void 0);
__decorate([
    type([CardInstance])
], PlayerState.prototype, "delayZone", void 0);
__decorate([
    type("boolean")
], PlayerState.prototype, "connected", void 0);
__decorate([
    type("boolean")
], PlayerState.prototype, "hasMulliganed", void 0);
__decorate([
    type("boolean")
], PlayerState.prototype, "lost", void 0);
__decorate([
    type(CardInstance)
], PlayerState.prototype, "resolvingOption", void 0);
__decorate([
    type("string")
], PlayerState.prototype, "botPersonaId", void 0);
__decorate([
    type("boolean")
], PlayerState.prototype, "hideIdentityFromSpectators", void 0);
__decorate([
    view(PRIVATE_VIEW_TAG),
    type("string")
], PlayerState.prototype, "spectatorNamesJson", void 0);
__decorate([
    view(PRIVATE_VIEW_TAG),
    type("uint16")
], PlayerState.prototype, "anonymousSpectatorCount", void 0);
__decorate([
    view(PRIVATE_VIEW_TAG),
    type("string")
], PlayerState.prototype, "manualInspectionJson", void 0);
__decorate([
    view(PLAYER_IDENTITY_VIEW_TAG),
    type("string")
], PlayerState.prototype, "equippedRankedTier", void 0);
__decorate([
    view(PLAYER_IDENTITY_VIEW_TAG),
    type("string")
], PlayerState.prototype, "avatarUrl", void 0);
//# sourceMappingURL=PlayerState.js.map