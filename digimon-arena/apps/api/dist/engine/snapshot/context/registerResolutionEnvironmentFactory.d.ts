import type { GameEngine } from "#api/engine/GameEngine";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
type Params = {
    engine: GameEngine;
    objects: RuntimeObjectRegistry;
};
export declare function registerResolutionEnvironmentFactory({ engine, objects }: Params): void;
export {};
//# sourceMappingURL=registerResolutionEnvironmentFactory.d.ts.map