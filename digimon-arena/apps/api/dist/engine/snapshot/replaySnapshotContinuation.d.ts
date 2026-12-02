import type { GameEngine } from "#api/engine/GameEngine";
import type { SnapshotContinuation } from "#api/engine/snapshot/SnapshotContinuation";
type Params = {
    engine: GameEngine;
    continuation: SnapshotContinuation;
    progress: () => number;
    events: () => number;
};
export declare function replaySnapshotContinuation({ engine, continuation, progress, events }: Params): Promise<void>;
export {};
//# sourceMappingURL=replaySnapshotContinuation.d.ts.map