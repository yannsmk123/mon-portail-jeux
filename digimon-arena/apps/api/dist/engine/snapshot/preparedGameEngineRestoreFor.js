import { prepareGameEngineRestore } from "#api/engine/snapshot/prepareGameEngineRestore";
const preparedRestores = new WeakMap();
export function preparedGameEngineRestoreFor(snapshot) {
    let prepared = preparedRestores.get(snapshot);
    if (prepared === undefined) {
        prepared = prepareGameEngineRestore({ snapshot }) ?? null;
        preparedRestores.set(snapshot, prepared);
    }
    return prepared ?? undefined;
}
