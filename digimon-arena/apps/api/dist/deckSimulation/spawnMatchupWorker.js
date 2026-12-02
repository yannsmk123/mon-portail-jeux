import { Worker } from "node:worker_threads";
import { MATCHUP_LIMITS } from "#api/deckSimulation/MATCHUP_LIMITS";
export function spawnMatchupWorker() {
    const worker = new Worker(new URL(import.meta.url.endsWith(".ts") ? "./matchupWorker.ts" : "./matchupWorker.js", import.meta.url), { resourceLimits: { maxOldGenerationSizeMb: MATCHUP_LIMITS.workerHeapMb } });
    worker.unref();
    return {
        postMessage: (request) => worker.postMessage(request),
        onMessage: (listener) => worker.on("message", (message) => listener(message)),
        onExit: (listener) => {
            worker.on("exit", listener);
            worker.on("error", listener);
        },
        terminate: () => void worker.terminate(),
    };
}
