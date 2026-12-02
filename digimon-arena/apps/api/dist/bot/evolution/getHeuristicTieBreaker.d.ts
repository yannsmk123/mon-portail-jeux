import type { Feature } from "#api/bot/evolution/heuristic";
import type { TrainingWindow } from "#api/bot/training/policy";
type Params = {
    window: TrainingWindow;
    features: Record<Feature, number>;
};
export declare function getHeuristicTieBreaker({ window, features }: Params): number;
export {};
//# sourceMappingURL=getHeuristicTieBreaker.d.ts.map