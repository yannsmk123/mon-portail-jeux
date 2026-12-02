import { EngineRuntimeCallbackKind } from "#api/engine/snapshot/context/EngineRuntimeCallbackKind";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function createResidentCostSourceActive({ engine, effect, ctx }) {
    const { isResidentCostSourceActive: _watcher, ...gateContext } = ctx;
    for (const value of [ctx, gateContext]) {
        engine.runtimeObjects.track({ value, key: EngineRuntimeObjectKind.EFFECT_CONTEXT.value });
    }
    const payload = { effect, ctx: gateContext };
    return engine.runtimeCallbacks.create({ key: EngineRuntimeCallbackKind.RESIDENT_COST_SOURCE_ACTIVE.value, payload });
}
