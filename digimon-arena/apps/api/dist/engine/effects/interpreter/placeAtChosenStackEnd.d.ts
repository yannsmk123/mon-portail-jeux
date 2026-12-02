import type { EffectContext } from "../EffectContext.js";
import type { CardInstance } from "@aegis/shared";
type VisibleCard = {
    instanceId: string;
    cardId: string;
};
/**
 * The identities the player may see among cards about to be placed. A face-down card in a
 * stack, under a Tamer, or in security stays unnamed. Hand cards also carry `faceUp: false`,
 * but their owner sees them, so the flag alone cannot decide.
 */
export declare function knownCards(ctx: EffectContext, cards: {
    instanceId: string;
    cardId: string;
}[]): VisibleCard[];
/**
 * Cards that enter one end of a digivolution stack together move at the same time, and the
 * player who activated the effect chooses their order (Comprehensive Rules §3-1-3-3,
 * §3-1-3-4; Q2264, Q4606). Returns the ids with order position 1 first: the card that ends
 * nearest the chosen end.
 *
 * No prompt when the order cannot matter (one card, or every card shares a card number), or
 * when the player may not see a card: `visibleCards` must name every card, so a blind or
 * face-down pick keeps its selection order instead of disclosing identities.
 */
export declare function orderForStackEnd(ctx: EffectContext, instanceIds: string[], visibleCards: VisibleCard[], atTop: boolean): Promise<string[]>;
/** {@link orderForStackEnd} for whole permanents, which the player orders by their top cards. */
export declare function orderPermanentsForStackEnd(ctx: EffectContext, permanentIds: string[], atTop: boolean): Promise<string[]>;
/** Place a group of loose cards at one end of `hostId`'s digivolution cards in a single move. */
export declare function placeAtStackEnd(ctx: EffectContext, hostId: string, instanceIds: string[], visibleCards: VisibleCard[], placement: {
    atTop: boolean;
    faceUp: boolean;
}): Promise<CardInstance[]>;
/**
 * "As this Digimon's top or bottom digivolution cards": one top-or-bottom choice covers
 * the whole group, then the group enters the stack as in {@link placeAtStackEnd}.
 */
export declare function placeAtChosenStackEnd(ctx: EffectContext, hostId: string, instanceIds: string[], visibleCards: VisibleCard[], faceUp: boolean): Promise<CardInstance[]>;
export {};
//# sourceMappingURL=placeAtChosenStackEnd.d.ts.map