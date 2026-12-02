import type { GameEngine } from "#api/engine/GameEngine";
import type { GameEngineSnapshot } from "#api/engine/snapshot/GameEngineSnapshot";
type Params = {
    engine: GameEngine;
    allowContinuation?: boolean;
};
export declare function snapshotGameEngine({ engine, allowContinuation }: Params): GameEngineSnapshot;
export {};
//# sourceMappingURL=snapshotGameEngine.d.ts.map