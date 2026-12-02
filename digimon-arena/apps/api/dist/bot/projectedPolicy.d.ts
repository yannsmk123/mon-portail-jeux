import type { Seat } from "@aegis/shared/schema/enums";
import type { GameEngine } from "../engine/GameEngine.js";
import type { Candidate } from "./candidates.js";
import { type BotPolicy, type EvaluationPolicyOptions } from "./policy.js";
import type { BotOptions } from "./BotPlayer.js";
import { type TrainingAction } from "./training/actions.js";
import type { BotView } from "./view.js";
/** Default live policy; explicit trained or scenario policies keep their own driver options. */
export declare function projectedBotOptions(input: {
    engine: GameEngine;
    seat: Seat;
    options?: BotOptions;
}): BotOptions;
export interface ProjectedScoreContext {
    view: BotView;
    candidate: Candidate;
    action: TrainingAction;
    score: number;
}
/** Evaluate authoritative legal declarations and their live costs using public observations. */
export declare function createProjectedEvaluationPolicy(input: {
    engine: GameEngine;
    seat: Seat;
    adjustMainScore?: (context: ProjectedScoreContext) => number;
    onMainChoice?: (candidate: Candidate | undefined) => void;
} & EvaluationPolicyOptions): BotPolicy;
//# sourceMappingURL=projectedPolicy.d.ts.map