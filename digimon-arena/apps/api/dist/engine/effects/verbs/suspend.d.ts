import { type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Suspending and unsuspending permanents.
 */
export declare function createSuspendVerbs(pc: PrimitivesContext): {
    fireSuspensionTriggers: (permanentIds: string[], opts?: {
        byEffectSeat?: Seat;
        byEffectCardId?: string;
        suppressWhenEffectSuspends?: boolean;
    }) => Promise<void>;
    canSuspend: (permanentId: string, effectSeat?: Seat) => boolean;
    suspend: (permanentIds: string[], opts?: {
        byEffectSeat?: Seat;
        byEffectCardId?: string;
        deferTriggers?: boolean;
        suppressWhenEffectSuspends?: boolean;
    }) => Promise<string[]>;
    canPayActivationCost: (permanentId: string, costKind: "suspend") => boolean;
    payActivationCost: (permanentId: string, costKind: "suspend") => boolean;
    canUnsuspend: (permanentId: string, effectSeat?: Seat) => boolean;
    unsuspend: (permanentIds: string[]) => Promise<void>;
};
//# sourceMappingURL=suspend.d.ts.map