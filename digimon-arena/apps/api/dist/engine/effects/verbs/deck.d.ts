import { CardInstance, type CardDefinition, type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Revealing, searching and adding to a security stack.
 */
export declare function createDeckVerbs(pc: PrimitivesContext): {
    reveal: (seat: Seat, n: number, sourceCardId?: string) => Promise<CardInstance[]>;
    searchDeck: (seat: Seat, filter: (def: CardDefinition) => boolean, opts?: {
        min?: number;
        max?: number;
    }) => Promise<CardInstance[]>;
    addSecurity: (seat: Seat, instanceIds: string[], opts?: {
        toTop?: boolean;
        faceUp?: boolean;
        detachPermanentTop?: boolean;
        toOwnerSecurity?: boolean;
    }) => Promise<void>;
};
//# sourceMappingURL=deck.d.ts.map