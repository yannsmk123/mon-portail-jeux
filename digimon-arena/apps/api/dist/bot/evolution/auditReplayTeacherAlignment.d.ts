import { type Feature, type HeuristicProgram } from "#api/bot/evolution/heuristic";
import type { TrainingObservation } from "#api/bot/training/observation";
type TeacherCase = {
    position: {
        hash: string;
    };
    result: {
        valid: boolean;
        preferred?: boolean;
        difference?: number | null;
        baseline: number;
        alternative: number | null;
        context: {
            observation: TrainingObservation;
            actions: {
                index: number;
                label?: string;
                features: Record<Feature, number>;
                card?: {
                    cardId: string;
                };
            }[];
        };
    };
};
type Params = {
    program: HeuristicProgram;
    baseline: HeuristicProgram;
    cases: TeacherCase[];
};
export declare function auditReplayTeacherAlignment({ program, baseline, cases }: Params): {
    supported: number;
    eligible: boolean;
    positions: {
        hash: string;
        preferred: boolean;
        difference: number | null | undefined;
        baseline: number;
        alternative: number | null;
        top: number[];
        aligned: boolean;
        equivalentTamerCopies: boolean;
        baselineDisplaced: boolean;
        scores: {
            index: number;
            baseline: number;
            candidate: number;
        }[];
    }[];
};
export {};
//# sourceMappingURL=auditReplayTeacherAlignment.d.ts.map