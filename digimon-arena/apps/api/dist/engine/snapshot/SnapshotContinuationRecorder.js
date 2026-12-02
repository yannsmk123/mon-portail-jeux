import { snapshotSettledGameEngine } from "#api/engine/snapshot/snapshotSettledGameEngine";
const MAX_CONTINUATION_INPUTS = 64;
export class SnapshotContinuationRecorder {
    #enabled = false;
    #anchor;
    #inputs = [];
    #events = 0;
    get isEnabled() {
        return this.#enabled;
    }
    enable() {
        this.#enabled = true;
    }
    noteEvent() {
        if (this.#anchor !== undefined) {
            this.#events++;
        }
    }
    recordInput({ engine, input }) {
        if (!this.#enabled || !engine.runtimeObjects.snapshotsEnabled) {
            return;
        }
        const anchor = findSettledSnapshot(engine);
        if (anchor !== undefined) {
            this.#anchor = anchor;
            this.#inputs = [];
            this.#events = 0;
        }
        if (this.#anchor === undefined) {
            return;
        }
        if (this.#inputs.length >= MAX_CONTINUATION_INPUTS) {
            this.#anchor = undefined;
            this.#inputs = [];
            this.#events = 0;
            return;
        }
        this.#inputs.push({ ...structuredClone(input), events: this.#events });
    }
    getContinuationSnapshot() {
        if (this.#anchor === undefined) {
            return undefined;
        }
        return { ...this.#anchor, continuation: { inputs: [...this.#inputs], events: this.#events } };
    }
}
function findSettledSnapshot(engine) {
    try {
        return snapshotSettledGameEngine({ engine });
    }
    catch {
        return undefined;
    }
}
