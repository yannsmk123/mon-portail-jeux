import type { GameEngine } from "#api/engine/GameEngine";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
type Params = {
    engine: GameEngine;
    objects: RuntimeObjectRegistry;
};
export declare function registerResolutionDependencyFactory({ engine, objects }: Params): void;
export {};
//# sourceMappingURL=registerResolutionDependencyFactory.d.ts.map