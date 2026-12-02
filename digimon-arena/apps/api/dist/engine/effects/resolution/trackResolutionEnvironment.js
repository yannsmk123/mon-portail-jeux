import { effectEnvironmentSnapshots } from "#api/engine/effects/resolution/effectEnvironmentSnapshots";
import { resolutionDependencySnapshots } from "#api/engine/effects/resolution/resolutionDependencySnapshots";
import { resolutionEnvironmentSnapshots } from "#api/engine/effects/resolution/resolutionEnvironmentSnapshots";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function trackResolutionEnvironment({ framework, environment, payload }) {
    if (!effectEnvironmentSnapshots.has(framework) || !resolutionDependencySnapshots.has(payload.dependencies)) {
        return;
    }
    resolutionEnvironmentSnapshots.set(environment, { framework, payload, ports: new Map(Object.entries(environment)) });
    framework.runtimeObjects?.track({ value: environment, key: EngineRuntimeObjectKind.RESOLUTION_ENVIRONMENT.value });
}
