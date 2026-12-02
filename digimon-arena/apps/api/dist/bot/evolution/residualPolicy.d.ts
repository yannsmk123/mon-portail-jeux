import type { Seat } from "@aegis/shared";
import type { GameEngine } from "../../engine/GameEngine.js";
import { type HeuristicProgram } from "./heuristic.js";
import { type BotProfile } from "#api/bot/profiles";
import type { TurnPlannerParameters } from "#api/bot/evolution/defaultTurnPlannerParameters";
import type { DecisionAnswerObservation } from "#api/bot/decisions/DecisionAnswerObservation";
/** Start with exactly the certified balanced policy; evolve bounded score adjustments. */
export declare const SEED_RESIDUAL: HeuristicProgram;
export declare function createResidualPolicy(input: {
    engine: GameEngine;
    seat: Seat;
    seed: number;
    program: HeuristicProgram;
    onDecision?: (trace: unknown) => void;
    onDecisionAnswer?: (observation: DecisionAnswerObservation) => void;
    profile?: BotProfile;
    planner?: TurnPlannerParameters;
}): import("../policy.js").BotPolicy<import("@aegis/shared").Intent>;
//# sourceMappingURL=residualPolicy.d.ts.map