import { populateTimingLockedEffect } from "#api/engine/effects/timingLock/populateTimingLockedEffect";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function createTimingLockedEffect({ payload, continuous, runtimeObjects }) {
    const locked = populateTimingLockedEffect({ target: {}, payload, continuous });
    runtimeObjects?.track({ value: locked, key: EngineRuntimeObjectKind.TIMING_LOCKED_EFFECT.value });
    return locked;
}
