import type { BotSearchResult, BotSearchTask } from "#api/bot/search/BotSearchTask";
import type { SearchRollout } from "#api/bot/search/SearchRollout";
type Params = {
    task: BotSearchTask;
    signal: AbortSignal;
    onRollout?: (rollout: SearchRollout) => void;
};
export declare function runBotSearchTask({ task, signal, onRollout }: Params): Promise<BotSearchResult>;
export {};
//# sourceMappingURL=runBotSearchTask.d.ts.map