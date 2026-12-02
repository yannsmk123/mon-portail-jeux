import type { GameEngineSnapshot } from "#api/engine/snapshot/GameEngineSnapshot";
import type { PreparedGameEngineRestore } from "#api/engine/snapshot/PreparedGameEngineRestore";
type Params = {
    snapshot: GameEngineSnapshot;
};
export declare function prepareGameEngineRestore({ snapshot }: Params): PreparedGameEngineRestore | undefined;
export {};
//# sourceMappingURL=prepareGameEngineRestore.d.ts.map