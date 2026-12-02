import type { CollectedEffect } from "#api/engine/effects/collect";
import type { GameEngine } from "#api/engine/GameEngine";
type DeferredSecurityRemoval = GameEngine["deferredSecurityRemovalTriggers"][number];
export declare function takeDeferredSecurityRemovalPending(engine: GameEngine, alreadyPending?: ReadonlySet<DeferredSecurityRemoval>): CollectedEffect[];
export {};
//# sourceMappingURL=takeDeferredSecurityRemovalPending.d.ts.map