import type { ReplacementInstallInstead, ReplacementInstallPrevent } from "#api/engine/effects/context/replacements";
import type { LeaveReplacementInstallParams } from "#api/engine/effects/interpreter/replacements/LeaveReplacementInstallParams";
type Params = {
    params: LeaveReplacementInstallParams;
    install: ReplacementInstallPrevent | ReplacementInstallInstead;
};
export declare function trackLeaveReplacementCallbacks({ params, install }: Params): void;
export {};
//# sourceMappingURL=trackLeaveReplacementCallbacks.d.ts.map