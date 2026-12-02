import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
import { InterpreterCallbackKind } from "#api/engine/effects/interpreter/snapshot/InterpreterCallbackKind";
import { SubTriggerCallbackField } from "#api/engine/effects/interpreter/subtriggers/SubTriggerCallbackField";
export function trackSubTriggerInstallCallbacks({ params, install }) {
    const registry = params.ctx.game?.runtimeCallbacks;
    if (registry === undefined) {
        return;
    }
    params.ctx.game?.runtimeObjects?.track({ value: params.ctx, key: EngineRuntimeObjectKind.EFFECT_CONTEXT.value });
    for (const { value: field } of Object.values(SubTriggerCallbackField)) {
        const callback = install[field];
        if (callback !== undefined) {
            registry.track({ callback, key: InterpreterCallbackKind.SUBTRIGGER.value, payload: { params, field } });
        }
    }
}
