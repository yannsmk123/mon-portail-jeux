import type { GameEngine } from "#api/engine/GameEngine";
import type { GameEngineSnapshot } from "#api/engine/snapshot/GameEngineSnapshot";
import type { BotPolicy } from "#api/bot/policy";
import type { Intent } from "@aegis/shared/protocol/intents";
import type { Seat } from "@aegis/shared/schema/enums";
import type { ReplayRecord } from "#api/replays/inputs/types";
import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
import { type TrainingWindow } from "#api/bot/training/policy";
import type { SeenOpponentCards } from "#api/bot/evolution/SeenOpponentCards";
import type { BotProfile } from "#api/bot/profiles";
type ContinuationOpponent = {
    policyFactory: (engine: GameEngine, seat: Seat) => BotPolicy<Intent | Promise<Intent>>;
    canChooseMainAction?: (engine: GameEngine) => boolean;
    maxMainPhaseActions?: number;
};
type Params = {
    record?: ReplayRecord;
    inputIndex?: number;
    engineSnapshot?: GameEngineSnapshot;
    forceArchetypeDeterminization?: boolean;
    randomKey?: string;
    seat: Seat;
    expectedInformation: string;
    sampleSeed: number;
    program: HeuristicProgram;
    opponentProgram?: HeuristicProgram;
    rootWindow?: TrainingWindow;
    rolloutPolicy?: BotPolicy;
    choose: (window: TrainingWindow) => number;
    chooseAfterRoot?: (window: TrainingWindow) => number;
    opponent?: ContinuationOpponent;
    maxMainPhaseActions?: number;
    signal?: AbortSignal;
    maxDurationMs?: number;
    turnLimit?: number;
    rolloutTurns?: number;
    maxRolloutDecisions?: number;
    seenOpponentCards?: SeenOpponentCards;
    profile?: BotProfile;
};
export declare function runReplayContinuation(input: Params): Promise<{
    valid: boolean;
    reward: number;
    reason: string;
    turn: number;
    failures: string[];
    ms: number;
    state: import("@aegis/shared").GameState;
    phasesMs: {
        restore: number;
        determinize: number;
        continuation: number;
        leaf: number;
    };
}>;
export {};
//# sourceMappingURL=runReplayContinuation.d.ts.map