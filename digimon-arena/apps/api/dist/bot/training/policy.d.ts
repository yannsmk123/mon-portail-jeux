import type { DecisionRequest, Intent, Seat } from "@aegis/shared";
import type { GameEngine } from "../../engine/GameEngine.js";
import type { BotPolicy } from "../policy.js";
import { type TrainingAction } from "./actions.js";
import { type TrainingObservation } from "./observation.js";
export interface TrainingWindow {
    observation: TrainingObservation;
    kind: string;
    teacher?: {
        action: number | null;
    };
    combat?: {
        targetsPlayer: boolean;
        mustBlock: boolean;
        targetPermanentId?: string;
    };
    request?: DecisionRequest;
    selected: readonly string[];
    actions: readonly TrainingAction[];
}
export type ChooseTrainingAction = (window: TrainingWindow) => number;
export type TrainingPolicy<Result extends Intent | Promise<Intent>> = BotPolicy<Result> & {
    /** Deferred plays the engine rejected for memory after the policy chose them; each is excluded until memory changes. */
    recoveredPlayRejections(): number;
};
export type ChooseAsyncTrainingAction = (window: TrainingWindow, signal: AbortSignal) => Promise<number>;
export declare function createTrainingPolicy(engine: GameEngine, seat: Seat, choose: ChooseTrainingAction, teacher?: BotPolicy): TrainingPolicy<Intent>;
export declare function createAsyncTrainingPolicy(engine: GameEngine, seat: Seat, choose: ChooseAsyncTrainingAction, teacher?: BotPolicy, mainActionSource?: () => TrainingAction[] | undefined): TrainingPolicy<Promise<Intent>>;
//# sourceMappingURL=policy.d.ts.map