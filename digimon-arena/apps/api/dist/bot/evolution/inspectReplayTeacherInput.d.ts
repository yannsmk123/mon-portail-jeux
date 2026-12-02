import type { ReplayRecord } from "#api/replays/inputs/types";
import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
type Params = {
    record: ReplayRecord;
    program: HeuristicProgram;
    capturePositions?: boolean;
    expected: {
        winnerSeat: number | null;
        reason: string;
        turn: number;
    };
};
export declare function inspectReplayTeacherInput(input: Params): Promise<{
    terminal: {
        winnerSeat: number | null;
        reason: string;
        turn: number;
    };
    positions: {
        inputIndex: number;
        seat: 0 | 1;
        information: string;
        baseline: number;
        chosen: number;
        priority: number;
        margin: number;
        hash: string;
    }[];
}>;
export {};
//# sourceMappingURL=inspectReplayTeacherInput.d.ts.map