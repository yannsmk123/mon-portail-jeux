import { runtimeEffectSnapshots } from "#api/engine/effects/interpreter/snapshot/runtimeEffectSnapshots";
import { sourceRuntimeObjectRegistries } from "#api/engine/snapshot/context/sourceRuntimeObjectRegistries";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function trackRuntimeEffect({ effect, cardId, timing, index, source, definition }) {
    const objects = sourceRuntimeObjectRegistries.get(source);
    if (objects === undefined || !objects.snapshotsEnabled) {
        return;
    }
    const methods = new Map();
    const properties = effect;
    for (const key of Object.keys(properties)) {
        const value = properties[key];
        if (typeof value === "function") {
            methods.set(key, value);
        }
    }
    runtimeEffectSnapshots.set(effect, { cardId, timing, index, source, definition, methods });
    objects.track({ value: effect, key: EngineRuntimeObjectKind.IR_EFFECT.value });
}
