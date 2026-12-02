import type { CostReplacementInstall } from "#api/engine/effects/interpreter/replacements/CostReplacementInstall";
import type { CostReplacementInstallParams } from "#api/engine/effects/interpreter/replacements/CostReplacementInstallParams";
type Params = {
    params: CostReplacementInstallParams;
    install: CostReplacementInstall;
};
export declare function trackCostReplacementCallbacks({ params, install }: Params): void;
export {};
//# sourceMappingURL=trackCostReplacementCallbacks.d.ts.map