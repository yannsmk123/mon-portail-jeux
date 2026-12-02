import type { SubTriggerInstall } from "#api/engine/effects/context/subTriggers";
import type { SubTriggerInstallParams } from "#api/engine/effects/interpreter/subtriggers/SubTriggerInstallParams";
type Params = {
    params: SubTriggerInstallParams;
    install: SubTriggerInstall;
};
export declare function trackSubTriggerInstallCallbacks({ params, install }: Params): void;
export {};
//# sourceMappingURL=trackSubTriggerInstallCallbacks.d.ts.map