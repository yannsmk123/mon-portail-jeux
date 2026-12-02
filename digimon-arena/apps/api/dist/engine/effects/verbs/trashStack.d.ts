import { CardInstance } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Atomic digivolution-card trashes and the redirect that picks their hosts.
 */
export declare function createTrashStackVerbs(pc: PrimitivesContext): {
    trashDigivolutionCardsAtomic: (selections: {
        hostPermanentId: string;
        instanceId: string;
    }[], exactCount: number, opts?: {
        byEffectSeat?: import("@aegis/shared").Seat;
        byEffectCardId?: string;
        isDigiBurst?: boolean;
    }) => Promise<CardInstance[]>;
    redirectDigivolutionTrashHosts: (hostPermanentIds: string[]) => Promise<string[]>;
};
//# sourceMappingURL=trashStack.d.ts.map