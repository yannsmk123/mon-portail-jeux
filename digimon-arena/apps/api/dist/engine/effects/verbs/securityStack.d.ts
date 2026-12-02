import { CardInstance, type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Reordering, moving and flipping cards inside a security stack.
 */
export declare function createSecurityStackVerbs(pc: PrimitivesContext): {
    shuffleSecurity: (seat: Seat) => void;
    revealCard: (seat: Seat, cardId: string, sourceCardId?: string) => void;
    securityToHand: (seat: Seat, n: number, opts?: {
        fromTop?: boolean;
        instanceIds?: string[];
    }) => Promise<CardInstance[]>;
    recoverToSecurity: (seat: Seat, n: number) => Promise<CardInstance[]>;
    flipTopSecurity: (seat: Seat) => boolean;
    flipSecurityFaceUp: (seat: Seat, opts?: {
        fromTop?: boolean;
    }) => boolean;
    flipSecurityFaceDown: (seat: Seat, instanceId: string) => boolean;
};
//# sourceMappingURL=securityStack.d.ts.map