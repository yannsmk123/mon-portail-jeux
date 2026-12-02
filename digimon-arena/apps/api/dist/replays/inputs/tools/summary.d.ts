import type { ReplayRun } from "../run.js";
import type { ReplayDivergence, ReplayRecord } from "../types.js";
/** The `run` command's result, as `--json` prints it. */
export interface RunSummary {
    matchId: string;
    serverRevision?: string;
    totalInputs: number;
    applied: number;
    /** Set when `--until` stopped the replay early: the input the shown state was waiting for. */
    stoppedBefore?: {
        index: number;
        input: string;
    };
    divergences: ReplayDivergence[];
    position: ReplayPosition;
    board: [SeatBoard, SeatBoard];
}
export interface ReplayPosition {
    turn: number;
    phase: string;
    turnSeat: number;
    /** The shared gauge as the engine stores it: positive favours the turn player. */
    memory: number;
    stateVersion: number;
    pendingDecision?: {
        seat: number;
        kind: string;
        prompt: string;
    };
    combatWindow?: {
        seat: number;
        kind: string;
    };
    gameOver: boolean;
    winnerSeat?: number;
}
export interface PermanentSummary {
    permanentId: string;
    instanceId: string;
    cardId: string;
    name?: string;
    dp: number;
    suspended: boolean;
    /** Digivolution cards under the top card. */
    sources: number;
    linked?: number;
}
export interface SeatBoard {
    seat: number;
    hand: number;
    deck: number;
    security: number;
    trash: number;
    breeding?: PermanentSummary;
    battleArea: PermanentSummary[];
}
export declare function summarizeRun(record: ReplayRecord, run: ReplayRun, until?: number): RunSummary;
/** The `run` command's human-readable output. */
export declare function formatSummary(summary: RunSummary): string[];
//# sourceMappingURL=summary.d.ts.map