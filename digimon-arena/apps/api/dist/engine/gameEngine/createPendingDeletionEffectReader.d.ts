import type { CardInstance } from "@aegis/shared/schema/CardInstance";
import type { GameEngine } from "#api/engine/GameEngine";
import type { CollectedEffect } from "#api/engine/effects/collect";
import type { TriggerInfo } from "#api/engine/effects/EffectContext";
interface Params {
    engine: GameEngine;
    trigger: TriggerInfo;
    transientCandidates: readonly CardInstance[];
}
export declare function createPendingDeletionEffectReader({ engine, trigger, transientCandidates, }: Params): () => readonly CollectedEffect[];
export {};
//# sourceMappingURL=createPendingDeletionEffectReader.d.ts.map