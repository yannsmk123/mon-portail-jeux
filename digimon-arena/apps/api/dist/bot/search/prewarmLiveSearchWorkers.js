import { getLiveSearchWorkerPool } from "#api/bot/search/getLiveSearchWorkerPool";
export function prewarmLiveSearchWorkers() {
    return getLiveSearchWorkerPool().prewarm();
}
