import { Permanent, type CardColor } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
type VirtualBase = {
    level: number;
    colors: CardColor[];
};
/**
 * Digivolving onto a permanent from a loose card instance.
 */
export declare function createDigivolveVerbs(pc: PrimitivesContext): {
    digivolveFromInstance: (targetPermanentId: string, sourceInstanceId: string, opts?: {
        payCost?: boolean;
        byEffect?: boolean;
        draw?: boolean;
        costDelta?: number;
        deferredCostReduction?: () => number;
        costOverride?: number;
        useAlternateCost?: boolean;
        ignoreLevel?: boolean;
        virtualBase?: VirtualBase;
        ignoreRequirements?: boolean;
        beforeWhenDigivolving?: () => Promise<void>;
        processRulesBeforeWhenDigivolving?: boolean;
        suppressWhenDigivolving?: boolean;
    }) => Promise<Permanent | undefined>;
    isEffectDigivolveBlocked: (targetPermanentId: string, evolvingCardId: string, virtualBase?: VirtualBase) => boolean;
};
export {};
//# sourceMappingURL=digivolve.d.ts.map