import { GameEngine, type GameEngineHooks } from "#api/engine/GameEngine";
import type { GameEngineSnapshot } from "#api/engine/snapshot/GameEngineSnapshot";
import type { PreparedGameEngineRestore } from "#api/engine/snapshot/PreparedGameEngineRestore";
type Params = {
    snapshot: GameEngineSnapshot;
    hooks: GameEngineHooks;
    prepared?: PreparedGameEngineRestore;
};
type RestoredGameEngine = {
    engine: GameEngine;
    completion: Promise<void>;
    ready: Promise<void>;
    redeliverOpenPrompts: () => void;
};
export declare function restoreGameEngine({ snapshot, hooks, prepared }: Params): RestoredGameEngine;
export {};
//# sourceMappingURL=restoreGameEngine.d.ts.map