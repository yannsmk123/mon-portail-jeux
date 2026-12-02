import type { Effect } from "#api/engine/effects/Effect";
import type { TimingLockedEffectPayload } from "#api/engine/effects/timingLock/TimingLockedEffectPayload";
export declare const timingLockedEffectPayloads: WeakMap<Effect, TimingLockedEffectPayload & {
    canActivate: Effect["canActivate"];
}>;
//# sourceMappingURL=timingLockedEffectPayloads.d.ts.map