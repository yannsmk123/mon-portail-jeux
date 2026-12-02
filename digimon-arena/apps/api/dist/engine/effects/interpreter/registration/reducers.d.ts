import type { EffectContext } from "../../EffectContext.js";
import type { Action, CardEffect, CardInstance, Condition, Cost, Permanent, Scaling } from "@aegis/shared";
/**
 * A self-targeted "when THIS card would be played, [gate], reduce the play cost by N" reducer.
 * Exactly one of `cost`, `costActions`, or (`condition`/`scaling`) applies:
 *   - `cost`: a structured, payable Cost (suspend/unsuspend/return/trash) — offered as a "you may"
 *     choice, paid via `payCost` (EX8-074, BT17-068, ...).
 *   - `costActions`: an "actions" cost body (place/trash/delete a card — SelectBind+PlaceUnder, or an
 *     optional Delete) — offered as a "you may" choice, paid by running the actions
 *     (BT12-112, BT8-043).
 *   - `condition`/`scaling`: no payment at all — a mandatory, automatic reduction gated by a board
 *     condition and/or scaled by a matching-card count (BT9-097, BT8-036, BT8-010, BT9-112).
 */
export interface WouldBePlayedSelfReducer {
    amount: number;
    /** Granted only after this reducer's printed payment succeeds. */
    grantsTrashDigiXros?: boolean;
    /** Cost reduction earned for each card committed by a deferred self-placement cost. */
    amountPerPaid?: number;
    raw: string;
    /**
     * Hand-written payment hook for costs whose card-selection/movement shape is not representable as
     * Cost. Returning a boolean grants `amount` once when true; returning a number reports how many
     * cards were committed and grants `amountPerPaid` for each (BT15-102's "up to 3, -4 each").
     */
    pay?: (ctx: EffectContext) => Promise<boolean | number>;
    cost?: Cost;
    costActions?: Action[];
    condition?: Condition;
    scaling?: Scaling;
    /** Applies continuously while the card is in hand, so it changes the card's cost there (Q1501). */
    whileInHand?: boolean;
}
/** Register a card-local, hand-written pay-time reducer without serializing executable behavior as IR. */
export declare function registerWouldBePlayedSelfReducer(cardId: string, reducer: WouldBePlayedSelfReducer): void;
export declare function collectWouldBePlayedSelfReducers(cardId: string, effects: readonly CardEffect[]): void;
export declare function isIntrinsicWouldBePlayedSelfReducerMarker(cardId: string, effect: CardEffect): boolean;
/** The self-targeted pay-time cost reducers for a played card (empty when none). */
export declare function wouldBePlayedSelfReducersFor(cardId: string): WouldBePlayedSelfReducer[];
export interface WouldDigivolveSelfReducer {
    cost?: Cost;
    condition?: Condition;
    scaling?: Scaling;
    sourceFilter?: import("@aegis/shared").Filter;
    sourceStackFilter?: import("@aegis/shared").Filter;
    amount: number;
    raw: string;
}
/**
 * A Static nested wouldDigivolve reducer whose source card is the imminent hand target. The
 * reducer is consumed by the digivolve pay-time path below, so leaving the marker in the
 * ordinary continuous ledger would arm the same reduction again after BT17-048 is already on
 * the field. This mirrors the intrinsic Digisorption marker path.
 */
export declare function isIntrinsicWouldDigivolveSelfReducerMarker(cardId: string, effect: CardEffect): boolean;
export declare function collectWouldDigivolveSelfReducers(cardId: string, effects: readonly CardEffect[]): void;
export declare function wouldDigivolveSelfReducersFor(cardId: string): WouldDigivolveSelfReducer[];
export declare function potentialWouldDigivolveSelfReduction(ctx: EffectContext, reducer: WouldDigivolveSelfReducer, target?: Permanent): number;
export declare function applyWouldDigivolveSelfReducer(ctx: EffectContext, reducer: WouldDigivolveSelfReducer, target?: Permanent): Promise<number>;
/**
 * Digivolution cards that paying this reducer may trash by rule: its cost places one of these
 * battle-area permanents under the played card, which sheds the permanent's own cards (§7-2-2-7).
 */
export declare function wouldBePlayedRuleTrashCandidates(ctx: EffectContext, reducer: WouldBePlayedSelfReducer): CardInstance[];
/**
 * Apply one self-targeted `wouldBePlayed` cost reducer at pay-time (called from
 * `GameEngine.fireBeforePayCost`). A `cost`/`costActions` reducer is a "you may" choice — decline,
 * or an unpayable cost, earns nothing; a `condition`/`scaling` reducer has no payment at all and
 * applies automatically (mandatory) whenever its gate holds, scaled by the matching-card count.
 *
 * `mandatory` skips the "you may" prompt when the play is only payable through this reduction:
 * the player must perform as much of the processing as needed to pay the cost (§1-3-11-3).
 */
export declare function applyWouldBePlayedSelfReducer(ctx: EffectContext, reducer: WouldBePlayedSelfReducer, mandatory?: boolean): Promise<void>;
/**
 * Read the reduction which automatically applies while this card remains in hand.
 *
 * This deliberately excludes every reducer with a payment or choice: targeting effects such
 * as LM-023 need the card's current use cost, not a speculative cost after a player might pay
 * an optional reducer. It is therefore the read-only counterpart to the final automatic branch
 * of {@link applyWouldBePlayedSelfReducer}.
 */
export declare function potentialWouldBePlayedSelfReduction(ctx: EffectContext, reducer: WouldBePlayedSelfReducer): number;
/** Read-only availability of a paid action-body self reducer, before offering its clause. */
export declare function canPayWouldBePlayedSelfReducer(ctx: EffectContext, reducer: WouldBePlayedSelfReducer): boolean;
export declare function wouldBePlayedSelfReducerPaymentCandidates(ctx: EffectContext, reducer: WouldBePlayedSelfReducer): Permanent[];
//# sourceMappingURL=reducers.d.ts.map