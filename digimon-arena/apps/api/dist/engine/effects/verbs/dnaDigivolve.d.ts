import { Permanent } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * DNA digivolution and App Fusion — the two forms that consume several materials.
 */
export declare function createDnaDigivolveVerbs(pc: PrimitivesContext): {
    dnaDigivolveInto: (materialPermanentIds: string[], resultInstanceId: string, opts?: {
        payCost?: boolean;
        extraMaterialInstanceIds?: string[];
        extraMaterialsOnBottom?: boolean;
        costOverride?: number;
        publicEntry?: boolean;
    }) => Promise<Permanent | undefined>;
    appFuseInto: (sourcePermanentId: string, resultInstanceId: string, requestedLinkedInstanceId?: string, costOverride?: number, opts?: {
        publicEntry?: boolean;
    }) => Promise<Permanent | undefined>;
};
//# sourceMappingURL=dnaDigivolve.d.ts.map