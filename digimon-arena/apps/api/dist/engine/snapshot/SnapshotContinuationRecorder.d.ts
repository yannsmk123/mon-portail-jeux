import type { GameEngine } from "#api/engine/GameEngine";
import type { GameEngineSnapshot } from "#api/engine/snapshot/GameEngineSnapshot";
import type { SnapshotContinuationInput } from "#api/engine/snapshot/SnapshotContinuationInput";
type PendingInput = SnapshotContinuationInput extends infer Input ? Input extends SnapshotContinuationInput ? Omit<Input, "events"> : never : never;
type RecordParams = {
    engine: GameEngine;
    input: PendingInput;
};
export declare class SnapshotContinuationRecorder {
    #private;
    get isEnabled(): boolean;
    enable(): void;
    noteEvent(): void;
    recordInput({ engine, input }: RecordParams): void;
    getContinuationSnapshot(): GameEngineSnapshot | undefined;
}
export {};
//# sourceMappingURL=SnapshotContinuationRecorder.d.ts.map