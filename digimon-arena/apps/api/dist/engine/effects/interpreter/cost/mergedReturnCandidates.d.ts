import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
export type ReturnCandidate = {
    pickId: string;
    boundId: string;
    cardId: string;
    cost: Cost;
};
export declare function mergedReturnCandidates(ctx: EffectContext, costs: readonly Cost[]): ReturnCandidate[] | undefined;
//# sourceMappingURL=mergedReturnCandidates.d.ts.map