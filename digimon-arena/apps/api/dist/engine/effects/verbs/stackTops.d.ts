import { CardInstance, type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * The top cards of a digivolution stack: peeling, de-digivolving, trashing,
 * purging armor and ascending to security.
 */
export declare function createStackTopsVerbs(pc: PrimitivesContext): {
    deDigivolve: (permanentId: string, n: number, opts?: {
        byEffectSeat?: Seat;
        byEffectCardId?: string;
        stopAtLevel?: number;
    }) => CardInstance[] | Promise<CardInstance[]>;
    trashStackTops: (permanentId: string, n: number, opts?: {
        byEffectSeat?: Seat;
        byEffectCardId?: string;
    }) => Promise<CardInstance[]>;
    armorPurge: (permanentId: string) => Promise<CardInstance | undefined>;
    ascendToSecurity: (instanceId: string) => Promise<boolean>;
    placeOwnTopAtStackBottom: (permanentId: string) => Promise<boolean>;
};
//# sourceMappingURL=stackTops.d.ts.map