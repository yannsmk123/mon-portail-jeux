import { CardInstance } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Mixed-material placement, breeding/battle movement, and ＜Link＞.
 */
export declare function createLinkingVerbs(pc: PrimitivesContext): {
    placeMixedMaterialsUnder: (targetPermanentId: string, orderedInstanceIds: string[]) => Promise<CardInstance[]>;
    movePermanentZone: (permanentId: string, direction: "toBreeding" | "toBattle") => Promise<boolean>;
    link: (targetPermanentId: string, instanceIds: string[]) => Promise<CardInstance[]>;
};
//# sourceMappingURL=linking.d.ts.map