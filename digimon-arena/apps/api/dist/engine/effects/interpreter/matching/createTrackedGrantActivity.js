import { createPermanentFilterMatch } from "#api/engine/effects/interpreter/matching/createPermanentFilterMatch";
import { InterpreterCallbackKind } from "#api/engine/effects/interpreter/snapshot/InterpreterCallbackKind";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function createTrackedGrantActivity(params) {
    const registry = params.ctx.game?.runtimeCallbacks;
    if (registry === undefined) {
        const matches = createPermanentFilterMatch(params);
        return () => matches(params.permanentId);
    }
    params.ctx.game?.runtimeObjects?.track({ value: params.ctx, key: EngineRuntimeObjectKind.EFFECT_CONTEXT.value });
    return registry.create({ key: InterpreterCallbackKind.GRANT_ACTIVITY.value, payload: params });
}
