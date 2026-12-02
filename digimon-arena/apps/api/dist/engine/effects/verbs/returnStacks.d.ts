import { CardInstance } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Returning the top cards of a digivolution stack to a deck or egg deck.
 */
export declare function createReturnStacksVerbs(pc: PrimitivesContext): {
    returnStackTopsToDeck: (instanceIds: string[], opts?: {
        byEffectSeat?: import("@aegis/shared").Seat;
        byEffectCardId?: string;
        position?: "top" | "bottom";
    }) => Promise<CardInstance[]>;
    returnToEggDeck: (instanceIds: string[]) => Promise<CardInstance[]>;
};
//# sourceMappingURL=returnStacks.d.ts.map