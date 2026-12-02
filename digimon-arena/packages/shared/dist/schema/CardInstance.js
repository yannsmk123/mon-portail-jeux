var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Schema, ArraySchema, type, view } from "@colyseus/schema";
/** View tag that reveals a physical card's identity to an authorized viewer. */
export const CARD_ID_VIEW_TAG = 4;
/** A server-authorized App Fusion route projected onto the owning hand card. */
export class AppFusionRoute extends Schema {
}
__decorate([
    type("string")
], AppFusionRoute.prototype, "hostPermanentId", void 0);
__decorate([
    type("string")
], AppFusionRoute.prototype, "linkedInstanceId", void 0);
__decorate([
    type("int8")
], AppFusionRoute.prototype, "projectedCost", void 0);
/**
 * A server-priced digivolution route projected onto the owning hand card. One entry per
 * (base permanent x cost path) the server would accept right now, carrying the memory it
 * would actually charge — every active continuous cost modifier already applied. The client
 * must not re-derive this from printed EvoCosts: a modifier that rewrites the cost (BT24-101
 * "Cost 1 for each of your security cards") lives in the engine, not in the card data.
 */
export class DigivolveRoute extends Schema {
}
__decorate([
    type("string")
], DigivolveRoute.prototype, "permanentId", void 0);
__decorate([
    type("int8")
], DigivolveRoute.prototype, "alternateRequirementIndex", void 0);
__decorate([
    type("int8")
], DigivolveRoute.prototype, "projectedCost", void 0);
/** A server-authorized DNA digivolution declaration for one hand card. */
export class DnaDigivolveRoute extends Schema {
    constructor() {
        super(...arguments);
        /** JSON string array of battle-area permanent ids consumed by this declaration. Nested
         * primitive ArraySchema values do not survive the Colyseus client decoder reliably. */
        this.materialPermanentIdsJson = "[]";
    }
}
__decorate([
    type("string")
], DnaDigivolveRoute.prototype, "materialPermanentIdsJson", void 0);
__decorate([
    type("int8")
], DnaDigivolveRoute.prototype, "projectedCost", void 0);
/**
 * A specific physical card in the match. Static card facts (DP, cost, colors,
 * level, effect text) come from CardDefinition in @aegis/shared/cards, looked up
 * by cardId; the instance carries only per-copy runtime data.
 */
export class CardInstance extends Schema {
    constructor() {
        super(...arguments);
        /** Chosen printing for this physical copy; hidden with its canonical identity. */
        this.artId = "";
        /** Public provenance of this stay in trash; empty unless discarded from a Digimon’s sources. */
        this.trashOriginCardId = "";
        this.faceUp = true; // false => redacted for opponents (see Visibility)
        /** Owner-visible activated abilities available while this loose card is in hand. */
        this.activatableEffectsJson = "";
        // Server-projected hand affordances, re-derived every continuous recompute by
        // GameEngine.syncHandAffordances and false/empty for every card outside the turn
        // player's hand. The client must not reconstruct play legality from card text:
        // turn, phase, open decisions, play prohibitions, colour requirements and memory
        // are already resolved here — the same contract as Permanent.attackablePermanentIds.
        this.playableFromHand = false;
        // Memory this card would cost to play right now, with every ACTIVE CONTINUOUS cost modifier
        // already applied — the exact figure `validatePlayCard` checked affordability against, kept
        // instead of being collapsed into `playableFromHand`. -1 means "not projected": the card is
        // outside the turn player's Main-phase hand, or its only route is a material declaration
        // (DigiXros / Assembly) whose reduction comes from materials nobody has chosen yet.
        //
        // An UPPER BOUND, not a ruling. A card with a [BeforePayCost] hook can still reduce this at
        // pay time, and resolving those means prompting the player and mutating the board, so they
        // are deliberately not simulated here. The client presents it as a prediction.
        this.projectedPlayCost = -1;
        /** Seat-level prohibition: material placement remains legal, but cannot reduce the play cost. */
        this.playCostReductionBlocked = false;
        // Own permanents this hand card may legally digivolve onto right now.
        this.digivolveTargetPermanentIds = new ArraySchema();
        // Own battle-area Digimon this card may legally be linked to right now (§6-5-1-4 /
        // §10-1), projected for the turn player's hand cards and battle-area top cards during
        // the Main phase by GameEngine.syncLinkTargets, and empty everywhere else. The client
        // must not rebuild link legality from the printed requirement: cost reductions, memory
        // and the source's own leave restrictions are already resolved here. Published like
        // `digivolveTargetPermanentIds` rather than under `PRIVATE_VIEW_TAG`: a view-tagged
        // primitive array breaks the client decoder in the scenario suite, so this shares
        // that projection's exposure of which hand cards have a legal recipient.
        this.linkTargetPermanentIds = new ArraySchema();
        /** Priced digivolution routes for this hand card. The owning hand zone already controls
         * visibility; leaving the nested collection untagged also lets routes projected after a
         * late hand arrival reach the owner, matching DNA routes below. */
        this.digivolveRoutes = new ArraySchema();
        /** Legal DNA declarations for this hand card, validated and priced by the server. The owning
         * hand zone already controls visibility; keeping this untagged matches public target projections. */
        this.dnaDigivolveRoutes = new ArraySchema();
        /** Legal App Fusion routes for this hand card. The owning hand zone controls visibility. */
        this.appFusionRoutes = new ArraySchema();
        this.negamonPlayEffectKey = "";
        this.oncePerTurnUsed = false;
    }
}
__decorate([
    type("string")
], CardInstance.prototype, "instanceId", void 0);
__decorate([
    view(CARD_ID_VIEW_TAG),
    type("string")
], CardInstance.prototype, "cardId", void 0);
__decorate([
    view(CARD_ID_VIEW_TAG),
    type("string")
], CardInstance.prototype, "artId", void 0);
__decorate([
    view(CARD_ID_VIEW_TAG),
    type("string")
], CardInstance.prototype, "trashOriginCardId", void 0);
__decorate([
    type("uint8")
], CardInstance.prototype, "ownerSeat", void 0);
__decorate([
    type("boolean")
], CardInstance.prototype, "faceUp", void 0);
__decorate([
    type("string")
], CardInstance.prototype, "activatableEffectsJson", void 0);
__decorate([
    type("boolean")
], CardInstance.prototype, "playableFromHand", void 0);
__decorate([
    type("int8")
], CardInstance.prototype, "projectedPlayCost", void 0);
__decorate([
    type("boolean")
], CardInstance.prototype, "playCostReductionBlocked", void 0);
__decorate([
    type(["string"])
], CardInstance.prototype, "digivolveTargetPermanentIds", void 0);
__decorate([
    type(["string"])
], CardInstance.prototype, "linkTargetPermanentIds", void 0);
__decorate([
    type([DigivolveRoute])
], CardInstance.prototype, "digivolveRoutes", void 0);
__decorate([
    type([DnaDigivolveRoute])
], CardInstance.prototype, "dnaDigivolveRoutes", void 0);
__decorate([
    type([AppFusionRoute])
], CardInstance.prototype, "appFusionRoutes", void 0);
__decorate([
    type("string")
], CardInstance.prototype, "negamonPlayEffectKey", void 0);
__decorate([
    type("boolean")
], CardInstance.prototype, "oncePerTurnUsed", void 0);
//# sourceMappingURL=CardInstance.js.map