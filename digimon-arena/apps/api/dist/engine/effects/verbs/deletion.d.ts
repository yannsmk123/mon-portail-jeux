import type { PrimitivesContext } from "./context.js";
export declare function createDeletionVerbs(pc: PrimitivesContext): {
    deletePermanent: (permanentIds: string[], cause?: import("../EffectContext.js").RemovalCause, opts?: {
        mechanic?: "Overclock";
        turnEndDeletion?: {
            sourceCardId: string;
            deletedCardId: string;
        };
        afterMovement?: (deletedPermanentIds: readonly string[]) => void;
    }) => Promise<number>;
};
//# sourceMappingURL=deletion.d.ts.map