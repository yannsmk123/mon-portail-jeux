import { type Intent, type Seat } from "@aegis/shared";
import type { ReplayRecord } from "#api/replays/inputs/types";
import type { TrainingWindow } from "#api/bot/training/policy";
import type { GameEngine } from "#api/engine/GameEngine";
export type ReplayAdvisor = (engine: GameEngine, seat: Seat, window: TrainingWindow) => Intent | number;
export type ReplayScorer = (engine: GameEngine, seat: Seat, window: TrainingWindow) => (number | null)[];
export interface ReplayPosition {
    inputIndex: number;
    seat: Seat;
    bot: boolean;
    turn: number;
    chosen: number | null;
    intent: Intent;
    advice: Record<string, number | null>;
    scores: Record<string, (number | null)[]>;
    window: TrainingWindow;
}
export interface ReplayPositions {
    matchId: string;
    winnerSeat: Seat | null;
    bots: [boolean, boolean];
    firstDivergence: number | null;
    applied: number;
    inputs: number;
    positions: ReplayPosition[];
}
export declare function replayPositions(record: ReplayRecord, advisors?: Record<string, ReplayAdvisor>, scorers?: Record<string, ReplayScorer>): Promise<ReplayPositions>;
//# sourceMappingURL=replayPositions.d.ts.map