import type { GameEngine } from "#api/engine/GameEngine";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
type Params = {
    engine: GameEngine;
    objects: RuntimeObjectRegistry;
};
export declare function registerTimingLockedEffectFactory({ engine, objects }: Params): void;
export {};
//# sourceMappingURL=registerTimingLockedEffectFactory.d.ts.map