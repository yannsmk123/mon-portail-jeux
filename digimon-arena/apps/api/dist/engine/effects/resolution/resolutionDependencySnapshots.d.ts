import type { ResolutionDeps } from "#api/engine/effects/resolution";
import type { ResolutionDependencySnapshot } from "#api/engine/effects/resolution/ResolutionDependencySnapshot";
export declare const resolutionDependencySnapshots: WeakMap<ResolutionDeps, {
    state: ResolutionDependencySnapshot;
    ports: Map<string, unknown>;
}>;
//# sourceMappingURL=resolutionDependencySnapshots.d.ts.map