import type { TrainingWindow } from "#api/bot/training/policy";
import type { TrainingObservation } from "#api/bot/training/observation";
interface GetOptionalCostFeaturesParams {
    window: TrainingWindow;
    index: number;
    sourceValue: number;
    own: TrainingObservation["players"][number];
}
export declare function getOptionalCostFeatures({ window, index, sourceValue, own }: GetOptionalCostFeaturesParams): {
    paymentDraw: number;
    paymentMemory: number;
    paymentRecovery: number;
    paymentCard: number;
    paymentValue: number;
    paymentStarter: number;
    paymentDuplicate: number;
};
export {};
//# sourceMappingURL=getOptionalCostFeatures.d.ts.map