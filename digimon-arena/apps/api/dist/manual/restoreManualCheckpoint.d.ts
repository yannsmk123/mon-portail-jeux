import type { GameState } from "@aegis/shared/schema/GameState";
import type { ManualCheckpoint } from "#api/manual/captureManualCheckpoint";
type Params = {
    state: GameState;
    checkpoint: ManualCheckpoint;
};
export declare function restoreManualCheckpoint({ state, checkpoint }: Params): void;
export {};
//# sourceMappingURL=restoreManualCheckpoint.d.ts.map