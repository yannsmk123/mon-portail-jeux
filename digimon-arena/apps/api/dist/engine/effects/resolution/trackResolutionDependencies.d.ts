import type { GameEngine } from "#api/engine/GameEngine";
import type { ResolutionDeps } from "#api/engine/effects/resolution";
import type { ResolutionDependencySnapshot } from "#api/engine/effects/resolution/ResolutionDependencySnapshot";
type Params = {
    engine: GameEngine;
    dependencies: ResolutionDeps;
    state: ResolutionDependencySnapshot;
};
export declare function trackResolutionDependencies({ engine, dependencies, state }: Params): void;
export {};
//# sourceMappingURL=trackResolutionDependencies.d.ts.map