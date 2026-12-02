import { CardInstance, type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Trashing out of a security stack.
 */
export declare function createSecurityTrashVerbs(pc: PrimitivesContext): {
    trashFromSecurity: (seat: Seat, n: number, opts?: {
        fromTop?: boolean;
        instanceIds?: string[];
        cause?: "effect" | "barrierCost";
        revealedFirst?: boolean;
    }) => Promise<CardInstance[]>;
    trashTopSecurityOfPlayerWithMostSecurity: (controllerSeat: Seat) => Promise<{
        seat: Seat;
        trashed: CardInstance[];
    }>;
};
//# sourceMappingURL=securityTrash.d.ts.map