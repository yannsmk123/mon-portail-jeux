import type { GameEngine } from "#api/engine/GameEngine";
import type { RandomSnapshot } from "#api/engine/random/RandomSnapshot";
type Params = {
    engine: GameEngine;
    snapshots: readonly [RandomSnapshot, RandomSnapshot];
};
export declare function restoreEngineRandom({ engine, snapshots }: Params): void;
export {};
//# sourceMappingURL=restoreEngineRandom.d.ts.map