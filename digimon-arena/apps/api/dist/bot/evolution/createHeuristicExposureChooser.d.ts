import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
import type { TrainingWindow } from "#api/bot/training/policy";
export type ExposureDecision = {
    window: TrainingWindow;
    candidate: number;
    baseline: number;
};
type Params = {
    program: HeuristicProgram;
    baseline: HeuristicProgram;
    seed: number;
    onDecision?: (decision: ExposureDecision) => void;
};
export declare function createHeuristicExposureChooser({ program, baseline, seed, onDecision }: Params): {
    choose: (window: TrainingWindow) => number;
    report: {
        decisions: number;
        main: number;
        triggered: number;
        changed: number;
    };
};
export {};
//# sourceMappingURL=createHeuristicExposureChooser.d.ts.map