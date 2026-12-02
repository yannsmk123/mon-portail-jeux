import { resolutionDependencySnapshots } from "#api/engine/effects/resolution/resolutionDependencySnapshots";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function trackResolutionDependencies({ engine, dependencies, state }) {
    resolutionDependencySnapshots.set(dependencies, { state, ports: new Map(Object.entries(dependencies)) });
    engine.runtimeObjects.track({ value: dependencies, key: EngineRuntimeObjectKind.RESOLUTION_DEPENDENCIES.value });
}
