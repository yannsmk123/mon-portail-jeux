import type { BotExperiment } from "#api/bot/experiment/BotExperiment";
export declare function startBotExperiment(environment: NodeJS.ProcessEnv): Promise<void>;
export declare function stopBotExperiment(): Promise<void>;
export declare function getActiveBotExperiment(): BotExperiment | undefined;
//# sourceMappingURL=activeBotExperiment.d.ts.map