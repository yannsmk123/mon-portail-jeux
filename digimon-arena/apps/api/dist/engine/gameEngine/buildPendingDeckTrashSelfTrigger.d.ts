import type { CollectedEffect } from "#api/engine/effects/collect";
import type { EffectContext } from "#api/engine/effects/EffectContext";
import type { GameEngine } from "#api/engine/GameEngine";
type Params = {
    engine: GameEngine;
    ctx: EffectContext;
};
export declare function buildPendingDeckTrashSelfTrigger({ engine, ctx }: Params): CollectedEffect | undefined;
export {};
//# sourceMappingURL=buildPendingDeckTrashSelfTrigger.d.ts.map