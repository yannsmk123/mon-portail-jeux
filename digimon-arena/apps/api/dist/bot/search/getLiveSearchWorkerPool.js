import { LiveSearchWorkerPool } from "#api/bot/search/LiveSearchWorkerPool";
const pool = new LiveSearchWorkerPool(1);
export function getLiveSearchWorkerPool() {
    return pool;
}
