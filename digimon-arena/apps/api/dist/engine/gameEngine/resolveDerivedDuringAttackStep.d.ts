import type { GameEngine } from "#api/engine/GameEngine";
import type { ArmedSubTrigger } from "#api/engine/gameEngine/subTriggerIdentity";
import type { CollectedEffect } from "#api/engine/effects/collect";
export declare function resolveDerivedDuringAttackStep({ engine, olderWatchers, olderNested, }: {
    engine: GameEngine;
    olderWatchers: ReadonlySet<ArmedSubTrigger>;
    olderNested: ReadonlySet<CollectedEffect>;
}): Promise<void>;
//# sourceMappingURL=resolveDerivedDuringAttackStep.d.ts.map