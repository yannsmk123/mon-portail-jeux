import { LeaveReplacementCallbackField } from "#api/engine/effects/interpreter/replacements/LeaveReplacementCallbackField";
import { InterpreterCallbackKind } from "#api/engine/effects/interpreter/snapshot/InterpreterCallbackKind";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function trackLeaveReplacementCallbacks({ params, install }) {
    const registry = params.ctx.game?.runtimeCallbacks;
    if (registry === undefined) {
        return;
    }
    params.ctx.game?.runtimeObjects?.track({ value: params.ctx, key: EngineRuntimeObjectKind.EFFECT_CONTEXT.value });
    const fields = install;
    for (const { value: field } of Object.values(LeaveReplacementCallbackField)) {
        const callback = fields[field];
        if (typeof callback === "function") {
            registry.track({
                callback: callback,
                key: InterpreterCallbackKind.LEAVE_REPLACEMENT.value,
                payload: { params, field },
            });
        }
    }
}
