import type { ContinuousEffectLedger } from "#api/engine/effects/continuous";
import type { Effect } from "#api/engine/effects/Effect";
import type { TimingLockedEffectPayload } from "#api/engine/effects/timingLock/TimingLockedEffectPayload";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
type Params = {
    payload: TimingLockedEffectPayload;
    continuous: ContinuousEffectLedger;
    runtimeObjects?: RuntimeObjectRegistry;
};
export declare function createTimingLockedEffect({ payload, continuous, runtimeObjects }: Params): Effect;
export {};
//# sourceMappingURL=createTimingLockedEffect.d.ts.map