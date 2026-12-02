import { type Permanent } from "@aegis/shared";
import type { ContinuousEffectLedger } from "#api/engine/effects/continuous";
export type DecoySource = {
    sourceCardId: string;
    effectText: string;
    specifiers: readonly string[] | undefined;
};
export declare function listDecoySources(continuous: ContinuousEffectLedger, holder: Permanent): DecoySource[];
//# sourceMappingURL=listDecoySources.d.ts.map