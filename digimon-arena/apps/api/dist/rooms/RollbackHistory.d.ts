import { rollbackStateFingerprint } from "#api/rooms/rollbackStateFingerprint";
import { RollbackKind } from "@aegis/shared/protocol/RollbackKind";
import { type ReplayInput, type ReplayRecord } from "#api/replays/inputs/types";
import type { GameState } from "@aegis/shared/schema/GameState";
type FingerprintSource = Parameters<typeof rollbackStateFingerprint>[0];
export declare class RollbackHistory {
    private readonly record;
    readonly inputs: ReplayInput[];
    private actions;
    private checkpoints;
    private turnFingerprints;
    private turns;
    versionOffset: number;
    constructor(record: Omit<ReplayRecord, "inputs" | "format" | "seats">);
    append(input: ReplayInput, engine?: FingerprintSource): void;
    acceptAction(index: number): void;
    beforeTurn(turn: number, engine: FingerprintSource): void;
    target(kind: RollbackKind, turn: number): {
        index: number;
        turn?: number;
    } | undefined;
    targetSeat(target: {
        index: number;
    }): number;
    rebuild(target: {
        index: number;
        turn?: number;
    }): Promise<import("#api/replays/inputs/run").ReplayRun>;
    commit(target: {
        index: number;
        turn?: number;
    }, state: GameState, liveVersion: number): void;
}
export {};
//# sourceMappingURL=RollbackHistory.d.ts.map