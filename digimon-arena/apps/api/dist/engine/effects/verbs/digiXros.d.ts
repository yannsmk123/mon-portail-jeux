import { type ZoneRef } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * ＜DigiXros＞ zone expansion: which extra zones a seat may pay materials from,
 * and for how long.
 */
export declare function createDigiXrosVerbs(pc: PrimitivesContext): {
    digiXrosExpandedZones: (seat: import("@aegis/shared").Seat, pendingPlayInstanceId?: string) => ZoneRef[];
    digiXrosExpandedZoneCounts: (seat: import("@aegis/shared").Seat, pendingPlayInstanceId?: string) => Partial<Record<ZoneRef, number>>;
    digiXrosPlayExpansionCount: (seat: import("@aegis/shared").Seat, pendingPlayInstanceId?: string) => number;
    expandDigiXrosZones: (seat: import("@aegis/shared").Seat, zones: ZoneRef[], duration: import("@aegis/shared").EffectDuration) => void;
    expandDigiXrosZonesForPlay: (seat: import("@aegis/shared").Seat, zones: ZoneRef[], duration: import("@aegis/shared").EffectDuration, pendingPlayInstanceId?: string, materialLimits?: Partial<Record<ZoneRef, number>>) => void;
    consumeDigiXrosPlayExpansions: (seat: import("@aegis/shared").Seat, pendingPlayInstanceId?: string) => void;
};
//# sourceMappingURL=digiXros.d.ts.map