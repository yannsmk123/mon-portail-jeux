import { createTamerAsDigimonMatch } from "#api/engine/effects/interpreter/matching/createTamerAsDigimonMatch";
import { InterpreterCallbackKind } from "#api/engine/effects/interpreter/snapshot/InterpreterCallbackKind";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function createTrackedTamerAsDigimonMatch(params) {
    const registry = params.ctx.game?.runtimeCallbacks;
    if (registry === undefined) {
        return createTamerAsDigimonMatch(params);
    }
    params.ctx.game?.runtimeObjects?.track({ value: params.ctx, key: EngineRuntimeObjectKind.EFFECT_CONTEXT.value });
    return registry.create({
        key: InterpreterCallbackKind.TAMER_AS_DIGIMON_MATCH.value,
        payload: params,
    });
}
