import type { ContinuousEffectLedger } from "./continuous.js";
/** Shared activation gate for timing masks and unconditional timing restrictions. */
export declare function isTimingActivationDisabled(continuous: Pick<ContinuousEffectLedger, "hasRestriction" | "isTimingEffectDisabled">, permanentId: string, timing: "whenDigivolving" | "whenAttacking" | "onPlay"): boolean;
//# sourceMappingURL=timingActivation.d.ts.map