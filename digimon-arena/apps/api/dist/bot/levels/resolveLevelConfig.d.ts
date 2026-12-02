import type { BotDifficulty } from "@aegis/shared/bot/BotDifficulty";
import type { BotStyle } from "@aegis/shared/bot/BotStyle";
import type { WeightScales } from "#api/bot/levels/weakenWeights";
type Params = {
    difficulty: BotDifficulty;
    style: BotStyle;
};
export type ResolvedLevelConfig = {
    temperature: number;
    topK: number;
    weightScales: WeightScales;
    usesResidual: boolean;
    usesTurnPlanner: boolean;
    searchSimulations: number;
    searchCandidateLimit: number;
    searchBudgetMs: number;
    searchStyle: BotStyle;
    minThinkMs: number;
    maxThinkMs: number;
};
export declare function resolveLevelConfig({ difficulty, style }: Params): ResolvedLevelConfig;
export {};
//# sourceMappingURL=resolveLevelConfig.d.ts.map