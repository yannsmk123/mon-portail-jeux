import type { GameEngine } from "#api/engine/GameEngine";
import type { SnapshotContinuationInput } from "#api/engine/snapshot/SnapshotContinuationInput";
type Params = {
    engine: GameEngine;
    input: SnapshotContinuationInput;
};
export declare function applySnapshotContinuationInput({ engine, input }: Params): void;
export {};
//# sourceMappingURL=applySnapshotContinuationInput.d.ts.map