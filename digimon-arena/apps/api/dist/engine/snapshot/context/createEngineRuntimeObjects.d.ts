import type { GameEngine } from "#api/engine/GameEngine";
import { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
type Params = {
    engine: GameEngine;
};
export declare function createEngineRuntimeObjects({ engine }: Params): RuntimeObjectRegistry;
export {};
//# sourceMappingURL=createEngineRuntimeObjects.d.ts.map