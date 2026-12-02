import type { EffectEnvironment } from "#api/engine/effects/context";
import type { ResolutionEnv } from "#api/engine/effects/stack";
import type { ResolutionEnvironmentSnapshot } from "#api/engine/effects/resolution/ResolutionEnvironmentSnapshot";
export declare const resolutionEnvironmentSnapshots: WeakMap<ResolutionEnv, {
    payload: ResolutionEnvironmentSnapshot;
    framework: EffectEnvironment;
    ports: Map<string, unknown>;
}>;
//# sourceMappingURL=resolutionEnvironmentSnapshots.d.ts.map