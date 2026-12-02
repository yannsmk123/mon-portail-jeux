import { Schema, ArraySchema } from "@colyseus/schema";
import type { Seat } from "./enums.js";
/** View tag that reveals a physical card's identity to an authorized viewer. */
export declare const CARD_ID_VIEW_TAG = 4;
/** A server-authorized App Fusion route projected onto the owning hand card. */
export declare class AppFusionRoute extends Schema {
    hostPermanentId: string;
    linkedInstanceId: string;
    projectedCost: number;
}
/**
 * A server-priced digivolution route projected onto the owning hand card. One entry per
 * (base permanent x cost path) the server would accept right now, carrying the memory it
 * would actually charge — every active continuous cost modifier already applied. The client
 * must not re-derive this from printed EvoCosts: a modifier that rewrites the cost (BT24-101
 * "Cost 1 for each of your security cards") lives in the engine, not in the card data.
 */
export declare class DigivolveRoute extends Schema {
    permanentId: string;
    /**
     * Which cost path this route prices. -1 is the path the server picks when the intent names
     * none (the printed EvoCost when it matches, otherwise the sole alternate or base-granted
     * path). A value >= 0 indexes `digivolutionRequirementsFor(cardId)` and is echoed back as
     * the intent's `alternateRequirementIndex`, so a card printing several alternate paths can
     * be priced — and chosen — one path at a time.
     */
    alternateRequirementIndex: number;
    /** Memory this route would cost right now. Same figure `validateDigivolve` checked. */
    projectedCost: number;
}
/** A server-authorized DNA digivolution declaration for one hand card. */
export declare class DnaDigivolveRoute extends Schema {
    /** JSON string array of battle-area permanent ids consumed by this declaration. Nested
     * primitive ArraySchema values do not survive the Colyseus client decoder reliably. */
    materialPermanentIdsJson: string;
    /** Memory the declaration would charge after active continuous modifiers. */
    projectedCost: number;
}
/**
 * A specific physical card in the match. Static card facts (DP, cost, colors,
 * level, effect text) come from CardDefinition in @aegis/shared/cards, looked up
 * by cardId; the instance carries only per-copy runtime data.
 */
export declare class CardInstance extends Schema {
    instanceId: string;
    cardId: string;
    /** Chosen printing for this physical copy; hidden with its canonical identity. */
    artId: string;
    /** Public provenance of this stay in trash; empty unless discarded from a Digimon’s sources. */
    trashOriginCardId: string;
    ownerSeat: Seat;
    faceUp: boolean;
    /** Owner-visible activated abilities available while this loose card is in hand. */
    activatableEffectsJson: string;
    playableFromHand: boolean;
    projectedPlayCost: number;
    /** Seat-level prohibition: material placement remains legal, but cannot reduce the play cost. */
    playCostReductionBlocked: boolean;
    digivolveTargetPermanentIds: ArraySchema<string>;
    linkTargetPermanentIds: ArraySchema<string>;
    /** Priced digivolution routes for this hand card. The owning hand zone already controls
     * visibility; leaving the nested collection untagged also lets routes projected after a
     * late hand arrival reach the owner, matching DNA routes below. */
    digivolveRoutes: ArraySchema<DigivolveRoute>;
    /** Legal DNA declarations for this hand card, validated and priced by the server. The owning
     * hand zone already controls visibility; keeping this untagged matches public target projections. */
    dnaDigivolveRoutes: ArraySchema<DnaDigivolveRoute>;
    /** Legal App Fusion routes for this hand card. The owning hand zone controls visibility. */
    appFusionRoutes: ArraySchema<AppFusionRoute>;
    negamonPlayEffectKey: string;
    oncePerTurnUsed: boolean;
}
//# sourceMappingURL=CardInstance.d.ts.map