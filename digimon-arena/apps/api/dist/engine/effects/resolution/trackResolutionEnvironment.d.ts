import type { EffectEnvironment } from "#api/engine/effects/context";
import type { ResolutionEnv } from "#api/engine/effects/stack";
import type { ResolutionEnvironmentSnapshot } from "#api/engine/effects/resolution/ResolutionEnvironmentSnapshot";
type Params = {
    framework: EffectEnvironment;
    environment: ResolutionEnv;
    payload: ResolutionEnvironmentSnapshot;
};
export declare function trackResolutionEnvironment({ framework, environment, payload }: Params): void;
export {};
//# sourceMappingURL=trackResolutionEnvironment.d.ts.map