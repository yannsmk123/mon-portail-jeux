import type { Feature, HeuristicProgram } from "#api/bot/evolution/heuristic";
import type { TrainingObservation } from "#api/bot/training/observation";
export declare function scoreFastHeuristic(program: HeuristicProgram, features: Record<Feature, number>, kind: string, sourceCardId?: string, observation?: TrainingObservation): number;
//# sourceMappingURL=scoreFastHeuristic.d.ts.map