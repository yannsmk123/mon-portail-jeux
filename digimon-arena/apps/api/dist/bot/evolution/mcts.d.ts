import type { Seat } from "@aegis/shared";
import type { TrainingWindow } from "../training/policy.js";
import type { RootWidening } from "#api/bot/evolution/RootWidening";
export interface SearchEdge {
    attempts: number;
    visits: number;
    reward: number;
    available: number;
}
export interface SearchNode {
    visits: number;
    edges: Map<string, SearchEdge>;
}
export interface SearchReport {
    requested: number;
    attempted: number;
    completed: number;
    invalid: number;
    nodes: number;
    leafEvaluations?: number;
    timeBudget?: {
        requestedMs: number;
        elapsedMs: number;
        exhausted: boolean;
    };
    root: {
        action: number;
        visits: number;
        meanReward: number;
    }[];
}
/** Legal offered intent is the action identity; decision sequence ids are incidental. */
export declare function actionKey(window: TrainingWindow, index: number): string;
export declare function informationKey(window: TrainingWindow): string;
/** Single-observer information-set tree; the other seat follows a fixed rollout policy.
 * Each simulation must reconstruct and determinize a real engine state in its runner.
 */
export declare function searchMcts(options: {
    root: TrainingWindow;
    seat: Seat;
    simulations: number;
    exploration?: number;
    maxDurationMs?: number;
    signal?: AbortSignal;
    rolloutChoose: (window: TrainingWindow) => number;
    rootPriors?: readonly number[];
    rootWidening?: RootWidening;
    simulate: (choose: (window: TrainingWindow) => number, simulation: number) => Promise<{
        reward: number;
        valid: boolean;
    }>;
}): Promise<{
    action: number;
    report: SearchReport;
}>;
//# sourceMappingURL=mcts.d.ts.map