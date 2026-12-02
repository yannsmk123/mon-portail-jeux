import type { Intent, Seat } from "@aegis/shared";
import type { GameEngine } from "#api/engine/GameEngine";
import type { BotPolicy } from "#api/bot/policy";
import type { BotProfile } from "#api/bot/profiles";
import type { HeuristicProgram } from "#api/bot/evolution/heuristic";
type Params = {
    engine: GameEngine;
    seat: Seat;
    policy: BotPolicy<Intent | Promise<Intent>>;
    fallbackPolicy: BotPolicy<Intent | Promise<Intent>>;
    profile: BotProfile;
    searchProfile?: BotProfile;
    program: HeuristicProgram;
    seed: number;
    simulations: number;
    candidateLimit?: number;
    maxDurationMs: number;
    decisionDeadlineMs?: number;
    getSeenOpponentCards: () => {
        main: readonly string[];
        eggs: readonly string[];
    };
};
export declare function createLiveSearchPolicy(input: Params): BotPolicy<Intent | Promise<Intent>>;
export {};
//# sourceMappingURL=createLiveSearchPolicy.d.ts.map