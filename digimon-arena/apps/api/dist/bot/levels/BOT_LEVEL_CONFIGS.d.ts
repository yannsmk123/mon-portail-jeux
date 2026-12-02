import { BotStyle } from "@aegis/shared/bot/BotStyle";
import type { WeightScales } from "#api/bot/levels/weakenWeights";
export type LevelStyleOverride = {
    temperature?: number;
    weightScales?: WeightScales;
    searchSimulations?: number;
    searchCandidateLimit?: number;
    searchStyle?: BotStyle;
};
export declare const BOT_LEVEL_CONFIGS: {
    readonly beginner: {
        readonly temperature: 5;
        readonly topK: 5;
        readonly weightScales: {
            readonly memoryHandover: 0.5;
            readonly crossZero: 0.5;
            readonly crossZeroPerReadyAttacker: 0.5;
        };
        readonly usesResidual: false;
        readonly usesTurnPlanner: false;
        readonly searchSimulations: 0;
        readonly searchCandidateLimit: 0;
        readonly searchBudgetMs: 0;
        readonly minThinkMs: 800;
        readonly maxThinkMs: 1600;
        readonly styleOverrides: {
            readonly defensive: {
                readonly weightScales: {
                    readonly memoryHandover: 1;
                    readonly crossZero: 1;
                    readonly crossZeroPerReadyAttacker: 1;
                };
            };
        };
    };
    readonly casual: {
        readonly temperature: 2.5;
        readonly topK: 4;
        readonly weightScales: {};
        readonly usesResidual: false;
        readonly usesTurnPlanner: false;
        readonly searchSimulations: 0;
        readonly searchCandidateLimit: 0;
        readonly searchBudgetMs: 0;
        readonly minThinkMs: 1200;
        readonly maxThinkMs: 2200;
        readonly styleOverrides: {
            readonly defensive: {
                readonly temperature: 0.9;
            };
        };
    };
    readonly standard: {
        readonly temperature: 0;
        readonly topK: 1;
        readonly weightScales: {
            readonly removal: 0.75;
            readonly loss: 0.75;
        };
        readonly usesResidual: false;
        readonly usesTurnPlanner: false;
        readonly searchSimulations: 0;
        readonly searchCandidateLimit: 0;
        readonly searchBudgetMs: 0;
        readonly minThinkMs: 2000;
        readonly maxThinkMs: 2800;
        readonly styleOverrides: {
            readonly aggressive: {
                readonly weightScales: {
                    readonly removal: 1;
                    readonly loss: 1;
                    readonly securityAttack: 0.8;
                };
            };
        };
    };
    readonly expert: {
        readonly temperature: 0;
        readonly topK: 1;
        readonly weightScales: {};
        readonly usesResidual: true;
        readonly usesTurnPlanner: false;
        readonly searchSimulations: 3;
        readonly searchCandidateLimit: 3;
        readonly searchBudgetMs: 900;
        readonly minThinkMs: 2000;
        readonly maxThinkMs: 2800;
        readonly styleOverrides: {
            readonly aggressive: {
                readonly weightScales: {
                    readonly securityAttack: 0.8;
                };
            };
            readonly defensive: {
                readonly weightScales: {
                    readonly removal: 0.75;
                    readonly loss: 0.75;
                };
            };
        };
    };
    readonly master: {
        readonly temperature: 0;
        readonly topK: 1;
        readonly weightScales: {};
        readonly usesResidual: true;
        readonly usesTurnPlanner: true;
        readonly searchSimulations: 20;
        readonly searchCandidateLimit: 8;
        readonly searchBudgetMs: 1450;
        readonly minThinkMs: 2000;
        readonly maxThinkMs: 2800;
        readonly styleOverrides: {
            readonly aggressive: {
                readonly weightScales: {
                    readonly securityAttack: 0.8;
                };
            };
            readonly defensive: {
                readonly weightScales: {
                    readonly removal: 0.75;
                    readonly loss: 0.75;
                };
            };
        };
    };
};
//# sourceMappingURL=BOT_LEVEL_CONFIGS.d.ts.map