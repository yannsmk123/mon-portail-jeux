import type { Effect } from "#api/engine/effects/Effect";
import type { RuntimeEffectSnapshot } from "#api/engine/effects/interpreter/snapshot/RuntimeEffectSnapshot";
type Params = Omit<RuntimeEffectSnapshot, "methods"> & {
    effect: Effect;
};
export declare function trackRuntimeEffect({ effect, cardId, timing, index, source, definition }: Params): void;
export {};
//# sourceMappingURL=trackRuntimeEffect.d.ts.map