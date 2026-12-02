import { CardInstance, type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Placing cards under a permanent, from hand, deck or a material save.
 */
export declare function createPlaceUnderVerbs(pc: PrimitivesContext): {
    placeUnder: (targetPermanentId: string, instanceIds: string[], opts?: {
        belowTop?: boolean;
        faceUp?: boolean;
    }) => Promise<CardInstance[]>;
    placePlayMaterialsUnder: (targetPermanentId: string, instanceIds: string[]) => Promise<CardInstance[]>;
    placeUnderFromDeck: (targetPermanentId: string, seat: Seat) => Promise<CardInstance | undefined>;
    materialSave: (permanentId: string) => Promise<boolean>;
};
//# sourceMappingURL=placeUnder.d.ts.map