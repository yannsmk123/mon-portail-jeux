import type { TrainingWindow } from "#api/bot/training/policy";
import type { ObservedCard, ObservedPermanent, TrainingObservation } from "#api/bot/training/observation";
interface GetDecisionFeaturesParams {
    window: TrainingWindow;
    index: number;
    card?: ObservedCard;
    unit?: ObservedPermanent;
    sourceValue: number;
    own: TrainingObservation["players"][number];
    enemy: TrainingObservation["players"][number];
}
export declare function getDecisionFeatures({ window, index, card, unit, sourceValue, own, enemy }: GetDecisionFeaturesParams): {
    selectionGain: number;
    selectionLoss: number;
    selectionRookie: number;
    selectionDuplicate: number;
    selectionNoop: number;
    decisionMemory: number;
    decisionDraw: number;
    decisionRecovery: number;
    decisionRemoval: number;
    decisionPlay: number;
    decisionEvolution: number;
    decisionUnsuspend: number;
    decisionCost: number;
    decisionUncertain: number;
};
export {};
//# sourceMappingURL=getDecisionFeatures.d.ts.map