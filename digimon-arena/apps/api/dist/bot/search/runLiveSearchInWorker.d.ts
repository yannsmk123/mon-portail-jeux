import type { BotSearchResult, BotSearchTask } from "#api/bot/search/BotSearchTask";
export declare function runLiveSearchInWorker({ task, signal, }: {
    task: BotSearchTask;
    signal: AbortSignal;
}): Promise<BotSearchResult>;
//# sourceMappingURL=runLiveSearchInWorker.d.ts.map