import { EffectDuration, CardInstance, type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Drawing, memory, and the ledgers that restrict either.
 */
export declare function createResourcesVerbs(pc: PrimitivesContext): {
    draw: (seat: Seat, n: number, opts?: {
        excludeInstanceIds?: readonly string[];
        drawReason?: "digivolution";
    }) => Promise<CardInstance[]>;
    gainMemory: (amount: number) => void;
    gainMemoryForSeat: (seat: Seat, amount: number, opts?: {
        isTamerEffect?: boolean;
    }) => void;
    restrictMemoryGain: (seat: Seat, duration: EffectDuration) => void;
    restrictCostReduction: (seat: Seat, costType: "play" | "digivolve" | "all", duration: EffectDuration) => void;
    restrictUnsuspendedDigivolve: (seat: Seat, sourceSeat: Seat, duration: EffectDuration) => void;
    restrictPlay: (seat: Seat, sourceSeat: Seat, match: import("../continuous.js").PlayMatch, mode: "play" | "move" | "playOrMove", duration: EffectDuration, byEffectOnly?: boolean, provenance?: {
        sourceCardId?: string;
        effectText?: string;
    }) => void;
    isPlayProhibited: (seat: Seat, cardId: string, mode: "play" | "move" | "useOption", fromZone?: import("@aegis/shared").ZoneRef) => boolean;
    disableSecurityEffect: (attackerPermanentId: string, sourceKind: "option" | "any", duration: EffectDuration) => void;
    disableSecurityEffectsForSeat: (attackerSeat: Seat, sourceKind: "option" | "any", duration: EffectDuration) => void;
    disableTimingEffect: (permanentId: string, timings: import("@aegis/shared").DisableTiming[], duration: EffectDuration) => void;
    disableTimingEffectsForPlayer: (seat: Seat, timings: import("@aegis/shared").DisableTiming[], duration: EffectDuration, matches: (permanentId: string) => boolean) => void;
    isTimingEffectDisabled: (permanentId: string, timing: import("@aegis/shared").DisableTiming) => boolean;
    declareWinner: (seat: Seat) => void;
    setMemory: (value: number) => void;
    setMemoryForSeat: (seat: Seat, value: number) => void;
    announceSuppressedDpModifier: (permanentId: string, delta: number) => void;
};
//# sourceMappingURL=resources.d.ts.map