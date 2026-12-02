import type { Primitives } from "#api/engine/effects/EffectContext";
import type { PrimitivesRuntimeState } from "#api/engine/effects/verbs/snapshot/PrimitivesRuntimeState";
type Params = {
    primitives: Primitives;
    state: PrimitivesRuntimeState;
};
export declare function restorePrimitivesRuntimeState({ primitives, state }: Params): void;
export {};
//# sourceMappingURL=restorePrimitivesRuntimeState.d.ts.map