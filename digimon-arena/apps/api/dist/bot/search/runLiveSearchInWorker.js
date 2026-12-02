import { getLiveSearchWorkerPool } from "#api/bot/search/getLiveSearchWorkerPool";
export function runLiveSearchInWorker({ task, signal, }) {
    return getLiveSearchWorkerPool().run({ task, signal });
}
