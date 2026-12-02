import type { HeuristicProgram } from "#api/bot/evolution/heuristic";
import { type BotProfile } from "#api/bot/profiles";
type Params = {
    program: HeuristicProgram;
    profile: BotProfile;
};
export declare function createStyledHeuristicProgram({ program, profile }: Params): HeuristicProgram;
export {};
//# sourceMappingURL=createStyledHeuristicProgram.d.ts.map