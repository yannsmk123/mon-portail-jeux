import type { PrimitivesContext } from "./context.js";
/**
 * Moving a whole permanent onto another one.
 */
export declare function createRelocateVerbs(pc: PrimitivesContext): {
    relocatePermanent: (destPermanentId: string, sourcePermanentId: string, opts?: {
        belowTop?: boolean;
        shedOwnCards?: boolean;
        faceUp?: boolean;
    }, emitMovementEvents?: boolean) => boolean;
    relocatePermanentByEffect: (destPermanentId: string, sourcePermanentId: string, opts?: {
        belowTop?: boolean;
        shedOwnCards?: boolean;
        faceUp?: boolean;
    }) => Promise<boolean>;
    relocatePermanentsByEffect: (destPermanentId: string, sourcePermanentIds: string[], opts?: {
        belowTop?: boolean;
        shedOwnCards?: boolean;
        faceUp?: boolean;
    }) => Promise<string[]>;
    placeEggAndPermanentsUnder: (destPermanentId: string, orderedCards: {
        instanceId: string;
        permanentId?: string;
    }[]) => Promise<void>;
};
//# sourceMappingURL=relocate.d.ts.map