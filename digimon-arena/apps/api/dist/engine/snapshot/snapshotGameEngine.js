import { snapshotSettledGameEngine } from "#api/engine/snapshot/snapshotSettledGameEngine";
export function snapshotGameEngine({ engine, allowContinuation = false }) {
    try {
        return snapshotSettledGameEngine({ engine });
    }
    catch (error) {
        const continuation = allowContinuation ? engine.snapshotContinuation.getContinuationSnapshot() : undefined;
        if (continuation === undefined || !engine.runtimeObjects.snapshotsEnabled) {
            throw error;
        }
        return continuation;
    }
}
