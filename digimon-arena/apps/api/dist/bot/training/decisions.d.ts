import { type DecisionRequest, type Intent } from "@aegis/shared";
/** Public metadata only: never resolve a blind choice from the engine's hidden zones. */
export interface SelectionCard {
    cardId?: string;
    playCost?: number;
    dp?: number;
    colors?: readonly string[];
    names?: readonly string[];
}
export interface DecisionChoice {
    key: string;
    label: string;
    referenceId?: string;
    intent?: Intent;
}
export interface DecisionStep {
    request: DecisionRequest;
    selected: readonly string[];
    choices: readonly DecisionChoice[];
}
export type SelectDecisionChoice = (step: DecisionStep) => number;
/** Execute the same decision program used by asynchronous inference. */
export declare function chooseDecisionIntent(request: DecisionRequest, cards: ReadonlyMap<string, SelectionCard>, choose: SelectDecisionChoice): Intent;
/** Every subset and order is reachable without materializing exponentially many intents. */
export declare function decisionSteps(request: DecisionRequest, cards: ReadonlyMap<string, SelectionCard>): Generator<DecisionStep, Intent, number>;
//# sourceMappingURL=decisions.d.ts.map