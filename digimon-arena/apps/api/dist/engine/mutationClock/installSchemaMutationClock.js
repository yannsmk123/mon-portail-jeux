import { ChangeTree } from "@colyseus/schema";
import { bumpEngineMutationClock } from "#api/engine/mutationClock/bumpEngineMutationClock";
const RECORDING_METHODS = [
    "change",
    "indexedOperation",
    "delete",
    "operation",
    "insertAt",
    "removeAt",
    "unshift",
    "markDirty",
];
let installed = false;
export function installSchemaMutationClock() {
    if (installed)
        return;
    installed = true;
    const prototype = ChangeTree.prototype;
    for (const name of RECORDING_METHODS) {
        const original = prototype[name];
        if (typeof original !== "function")
            throw new Error(`Schema change tracker has no ${name} method`);
        prototype[name] = function (...args) {
            bumpEngineMutationClock();
            return original.apply(this, args);
        };
    }
}
