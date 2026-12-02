import type { RuntimeReferenceRegistry } from "#api/engine/snapshot/RuntimeReferenceRegistry";
import { EffectTiming } from "@aegis/shared/schema/enums";
import { ResolutionPlan } from "#api/engine/decisions/resolutionPlan";
import type { CollectedEffect } from "#api/engine/effects/collect";
import type { TimingWindowData } from "#api/engine/effects/resolution/TimingWindowData";
import type { RuntimeCallbackRegistry } from "#api/engine/snapshot/RuntimeCallbackRegistry";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
import type { RuntimeGraphSnapshot } from "#api/engine/snapshot/RuntimeGraphSnapshot";
type Params = {
    timing: EffectTiming;
    passBudget: number;
};
type SnapshotParams = {
    callbacks?: RuntimeCallbackRegistry;
    objects?: RuntimeObjectRegistry;
    references?: RuntimeReferenceRegistry;
};
type RestoreParams = {
    snapshot: RuntimeGraphSnapshot;
    callbacks?: RuntimeCallbackRegistry;
    objects?: RuntimeObjectRegistry;
    references?: RuntimeReferenceRegistry;
};
export declare class TimingWindowState implements TimingWindowData {
    timing: EffectTiming;
    plan: ResolutionPlan;
    declined: Set<string>;
    loopStopped: Set<string>;
    resolved: Set<string>;
    inProgress: Set<string>;
    activationTiers: Map<string, number>;
    newestTier: number;
    everCollected: Set<string>;
    departed: Set<string>;
    identityAtFirstCollect: Map<string, string>;
    passes: number;
    passBudget: number;
    stopAttempts: number;
    lastCollected: readonly CollectedEffect[];
    sourceArrivals: Map<string, {
        source: number | undefined;
        host: number | undefined;
    }>;
    reportedWithoutLegalOutcome: Set<string>;
    scopeOpen: boolean;
    activeDrains: number;
    constructor({ timing, passBudget }: Params);
    getRuntimeState(): TimingWindowData;
    restoreRuntimeState(value: unknown): void;
    snapshot({ callbacks, objects, references }?: SnapshotParams): RuntimeGraphSnapshot;
    restore({ snapshot, callbacks, objects, references }: RestoreParams): void;
}
export {};
//# sourceMappingURL=TimingWindowState.d.ts.map