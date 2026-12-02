import { InterpreterCallbackKind } from "#api/engine/effects/interpreter/snapshot/InterpreterCallbackKind";
export function createTrackedNoPermanentMatch(ctx) {
    const registry = ctx.game?.runtimeCallbacks;
    if (registry === undefined) {
        return () => false;
    }
    return registry.create({
        key: InterpreterCallbackKind.NO_PERMANENT_MATCH.value,
        payload: null,
    });
}
