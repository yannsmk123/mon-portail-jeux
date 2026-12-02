import type { EffectContext } from "../../EffectContext.js";
import { DefinitionFacts } from "../matching/definition.js";
import type { Action } from "@aegis/shared";
/** Cards whose rule text changes a static fact only while they are revealed from deck. */
export declare function revealedDefinition(ctx: {
    game: Pick<EffectContext["game"], "definitionOf">;
}, card: import("@aegis/shared").CardInstance): DefinitionFacts;
/**
 * Reveal without moving cards. Deck reveals use the primitive that flips the top N
 * cards face-up in place. Hand reveals select the cards to expose but intentionally
 * perform no zone movement; the follow-up actions carry any actual disposition.
 */
export declare function runReveal(ctx: EffectContext, action: Extract<Action, {
    kind: "Reveal";
}>): Promise<void>;
/**
 * Look at private cards without changing their zone, face state, or public event stream.
 * The zero-card selection request is addressed to the effect controller and carries the
 * looked-at identities only in its unicast `visibleCards` metadata.
 */
export declare function runLook(ctx: EffectContext, action: Extract<Action, {
    kind: "Look";
}>): Promise<void>;
export declare function runHandRevealAdd(ctx: EffectContext, action: Extract<Action, {
    kind: "HandRevealAdd";
}>): Promise<void>;
/**
 * Reveal the top N, then dispatch each matching revealed card per its `to`
 * disposition (add to hand / play without cost), and send the rest to the deck
 * bottom/top (or trash) in any order. The reveal flips the top N face-up in place;
 * `returnToHand`/`returnToDeck`/`trash` then act on those deck instances.
 *
 * "play" is executable: the chosen revealed deck card is moved to hand and played
 * free (the net effect of "play a card among them without paying its cost").
 * "digivolve" moves a chosen revealed card onto a compatible host without paying
 * its cost. Its evolution bonus draw occurs while the unrevealed deck is still
 * separate; the remaining revealed cards return before [When Digivolving] opens
 * (BT1-078 KB Q931/Q932).
 */
export declare function runRevealAdd(ctx: EffectContext, action: Extract<Action, {
    kind: "RevealAdd";
}>): Promise<void>;
/**
 * BT14-067-style reveal-reference budget:
 * opponent reveals top N, controller chooses one revealed Digimon card, deletes
 * opponent Digimon whose total printed play cost is <= the chosen card's play cost,
 * then returns the revealed pool to top or bottom of the revealed player's deck.
 */
export declare function runRevealChooseDeleteBudget(ctx: EffectContext, action: Extract<Action, {
    kind: "RevealChooseDeleteBudget";
}>): Promise<void>;
export declare function inspectOwnSecurity(ctx: EffectContext): Promise<void>;
export declare function runRevealAction(ctx: EffectContext, action: Action, options?: {
    deferSecurityInspection?: boolean;
}): Promise<boolean>;
//# sourceMappingURL=reveal.d.ts.map