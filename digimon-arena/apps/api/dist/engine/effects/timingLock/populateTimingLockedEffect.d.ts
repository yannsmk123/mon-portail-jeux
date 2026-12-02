import type { ContinuousEffectLedger } from "#api/engine/effects/continuous";
import type { Effect } from "#api/engine/effects/Effect";
import type { TimingLockedEffectPayload } from "#api/engine/effects/timingLock/TimingLockedEffectPayload";
type Params = {
    target: object;
    payload: TimingLockedEffectPayload;
    continuous: ContinuousEffectLedger;
};
export declare function populateTimingLockedEffect({ target, payload, continuous }: Params): Effect;
export {};
//# sourceMappingURL=populateTimingLockedEffect.d.ts.map