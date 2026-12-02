import { runAction } from "#api/engine/effects/interpreter/dispatch";
export function createDelayedEffectBody({ effect, bindings }) {
    return async (context) => {
        if (bindings.boundPlayed !== undefined) {
            context.boundPlayed = new Map([...(context.boundPlayed ?? []), ...bindings.boundPlayed]);
        }
        if (bindings.boundCardInstances !== undefined) {
            context.boundCardInstances = new Map([...(context.boundCardInstances ?? []), ...bindings.boundCardInstances]);
        }
        if (bindings.selections !== undefined) {
            context.selections = new Map([...(context.selections ?? []), ...bindings.selections]);
        }
        if (bindings.namedCounts !== undefined) {
            context.namedCounts = new Map([...(context.namedCounts ?? []), ...bindings.namedCounts]);
        }
        await runAction(context, effect);
    };
}
