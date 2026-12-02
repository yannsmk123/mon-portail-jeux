import { type CardInstance, type Seat } from "@aegis/shared";
import type { TriggerInfo } from "../../effects/EffectContext.js";
import type { GameEngine } from "../../GameEngine.js";
import type { CollectedEffect } from "../../effects/collect.js";
import { type ArmedSubTrigger } from "../subTriggerIdentity.js";
/**
 * Resolve the two trigger families created by one deletion. Ascension is deliberately
 * represented in the ordinary orderTriggers channel: if it resolves first, the card leaves
 * trash and the subsequent On Deletion collection correctly drops that pending effect (Q7100).
 *
 * `fire` opens the [On Deletion] window; the pooled rule-check flush substitutes the
 * non-deferring runner so the whole pass resolves as one window.
 */
export declare function resolveDeletionReactions(engine: GameEngine, trigger: TriggerInfo, ascensionCandidates: readonly {
    instanceId: string;
    seat: Seat;
}[], fire?: (deletionTrigger: TriggerInfo, simultaneousPending?: readonly CollectedEffect[]) => Promise<void>, transientCandidates?: readonly CardInstance[], deferNested?: boolean, prearmedDeletionSubTriggers?: readonly ArmedSubTrigger[]): Promise<void>;
//# sourceMappingURL=deletionReactions.d.ts.map