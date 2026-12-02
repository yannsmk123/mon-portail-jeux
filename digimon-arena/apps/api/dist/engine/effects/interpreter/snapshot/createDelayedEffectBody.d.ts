import type { EffectContext } from "#api/engine/effects/context/effectContext";
import type { DelayedEffectPayload } from "#api/engine/effects/interpreter/snapshot/DelayedEffectPayload";
type Params = DelayedEffectPayload;
export declare function createDelayedEffectBody({ effect, bindings }: Params): (context: EffectContext) => Promise<void>;
export {};
//# sourceMappingURL=createDelayedEffectBody.d.ts.map