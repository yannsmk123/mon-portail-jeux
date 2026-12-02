import { CardInstance, type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Returning permanents and loose cards to a hand or deck.
 */
export declare function createReturnsVerbs(pc: PrimitivesContext): {
    returnToHand: (instanceIds: string[], opts?: {
        silent?: boolean;
        byEffectSeat?: Seat;
        detachPermanentTop?: boolean;
        publicIdentities?: boolean;
        isRuleProcess?: boolean;
    }) => Promise<CardInstance[]>;
    returnToDeck: (instanceIds: string[], opts?: {
        toTop?: boolean;
        byEffectSeat?: Seat;
        byEffectCardId?: string;
        suppressWhenEffectAddsToDeck?: boolean;
    }) => Promise<CardInstance[]>;
};
//# sourceMappingURL=returns.d.ts.map