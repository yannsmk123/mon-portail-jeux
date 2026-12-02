import type { Action, Target } from "@aegis/shared";
import type { EffectContext } from "#api/engine/effects/EffectContext";
import { type LooseCandidate } from "#api/engine/effects/interpreter/targeting/loose";
type ResolveFilteredPlayCandidatesParams = {
    ctx: EffectContext;
    action: Extract<Action, {
        kind: "PlayWithoutCost";
    }>;
};
type FilteredPlayCandidates = {
    candidates: LooseCandidate[];
    target: Target;
    zones: NonNullable<Extract<Action, {
        kind: "PlayWithoutCost";
    }>["from"]>;
    costReduction: number | undefined;
};
export declare function resolveFilteredPlayCandidates({ ctx, action, }: ResolveFilteredPlayCandidatesParams): Promise<FilteredPlayCandidates>;
export {};
//# sourceMappingURL=resolveFilteredPlayCandidates.d.ts.map