import type { GameEngine } from "#api/engine/GameEngine";
import type { RandomSnapshot } from "#api/engine/random/RandomSnapshot";
type Params = {
    engine: GameEngine;
};
export declare function snapshotEngineRandom({ engine }: Params): readonly [RandomSnapshot, RandomSnapshot];
export {};
//# sourceMappingURL=snapshotEngineRandom.d.ts.map