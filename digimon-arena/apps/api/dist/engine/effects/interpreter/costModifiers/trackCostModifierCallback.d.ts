import type { RuntimeCallback } from "#api/engine/snapshot/RuntimeCallback";
import type { CostModifierCallbackField } from "#api/engine/effects/interpreter/costModifiers/CostModifierCallbackField";
import type { CostModifierMatchParams } from "#api/engine/effects/interpreter/costModifiers/CostModifierMatchParams";
type Params = {
    params: CostModifierMatchParams;
    callback: RuntimeCallback;
    field: CostModifierCallbackField;
};
export declare function trackCostModifierCallback({ params, callback, field }: Params): void;
export {};
//# sourceMappingURL=trackCostModifierCallback.d.ts.map