import type { Feature, HeuristicRule } from "#api/bot/evolution/heuristic";
import type { TrainingObservation } from "#api/bot/training/observation";
export declare function matchesHeuristicCondition(input: {
    condition: HeuristicRule["when"];
    features: Record<Feature, number>;
    kind: string;
    sourceCardId?: string;
    observation?: TrainingObservation;
}): boolean;
//# sourceMappingURL=matchesHeuristicCondition.d.ts.map