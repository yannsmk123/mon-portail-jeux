import type { BotSearchResult, BotSearchTask } from "#api/bot/search/BotSearchTask";
import type { LiveSearchWorkerUsage } from "#api/bot/search/LiveSearchWorkerUsage";
export declare class LiveSearchWorkerPool {
    private readonly slots;
    private readonly queue;
    private readonly workerLimit;
    private readonly queueLimit;
    private retiredActiveMs;
    private started;
    private completed;
    private readonly fallbacks;
    constructor(workerLimit?: number);
    run({ task, signal }: {
        task: BotSearchTask;
        signal: AbortSignal;
    }): Promise<BotSearchResult>;
    private search;
    readUsage(): LiveSearchWorkerUsage;
    prewarm(): Promise<void>;
    private dispatch;
    private release;
    private createSlot;
    private replace;
    private fail;
    private retire;
    private settle;
}
//# sourceMappingURL=LiveSearchWorkerPool.d.ts.map