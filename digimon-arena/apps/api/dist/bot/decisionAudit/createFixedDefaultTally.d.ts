import type { DecisionAnswerObservation } from "#api/bot/decisions/DecisionAnswerObservation";
import type { FixedDefaultTally } from "#api/bot/decisionAudit/FixedDefaultTally";
type Params = {
    maximumExamples?: number;
};
export declare function createFixedDefaultTally({ maximumExamples }?: Params): {
    observe: (observation: DecisionAnswerObservation) => void;
    report: () => FixedDefaultTally;
};
export {};
//# sourceMappingURL=createFixedDefaultTally.d.ts.map