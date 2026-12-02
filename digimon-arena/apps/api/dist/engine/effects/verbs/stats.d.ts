import { EffectDuration, type Permanent } from "@aegis/shared";
import type { EvoCostMatch } from "../modifiers.js";
import type { PrimitivesContext } from "./context.js";
export declare function createStatsVerbs(pc: PrimitivesContext): {
    modifyDP: (permanentId: string, delta: number, duration: EffectDuration, opts?: {
        continuous?: boolean;
        sourceInstanceId?: string;
        sourceSeat?: import("@aegis/shared").Seat;
        sourceKinds?: string[];
        skipsCurrentOpponentTurnEnd?: boolean;
    }) => void;
    modifyPlayerDP: (seat: import("@aegis/shared").Seat, delta: number, duration: EffectDuration, opts?: {
        sourceCardId?: string;
        effectText?: string;
        ownerSeat?: import("@aegis/shared").Seat;
        sourceSeat?: import("@aegis/shared").Seat;
        sourceKinds?: string[];
        skipsCurrentOpponentTurnEnd?: boolean;
        matches?: (permanentId: string) => boolean;
    }) => void;
    setBaseDP: (permanentId: string, value: number, duration: EffectDuration) => void;
    grantPierce: (permanentId: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }) => void;
    changeEvoCost: (filter: (m: EvoCostMatch) => boolean, delta: number, opts?: {
        setFixed?: boolean;
        once?: boolean;
        continuous?: boolean;
        onConsume?: (match: EvoCostMatch) => void;
        intrinsicCardId?: string;
        intrinsicEffectKey?: object;
    }) => void;
    changePlayCost: (filter: (facts: {
        def: import("@aegis/shared").CardDefinition;
        controllerSeat: import("@aegis/shared").Seat;
        permanentId?: string;
    }) => boolean, delta: number, opts?: {
        setFixed?: boolean;
        continuous?: boolean;
        intrinsicCardId?: string;
        intrinsicEffectKey?: object;
    }) => void;
    canAffordEffectPlay: (instanceId: string, opts?: {
        costDelta?: number;
        useAsOption?: boolean;
        controllerSeat?: import("@aegis/shared").Seat;
    }) => Promise<boolean>;
    effectivePlayCost: (permanent: Permanent) => number;
    effectiveLooseUseCost: (instanceId: string, controllerSeat: import("@aegis/shared").Seat) => number | undefined;
    inHandCost: (instanceId: string, controllerSeat: import("@aegis/shared").Seat) => number | undefined;
};
//# sourceMappingURL=stats.d.ts.map