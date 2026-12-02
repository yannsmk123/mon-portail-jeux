import { Permanent, type CardInstance } from "@aegis/shared";
import type { GameEngine } from "../../GameEngine.js";
/**
 * Locate a CardInstance anywhere on the board (a permanent's top card, its
 * digivolution stack, or a linked card), returning the instance and the permanent
 * carrying it (undefined for a loose card not on a permanent). Used by
 * activateEffect to resolve the source of a `[Main]` ability.
 */
export declare function findInstance(engine: GameEngine, instanceId: string): {
    instance: CardInstance;
    permanent: Permanent | undefined;
} | undefined;
/**
 * Locate a CardInstance anywhere the continuous-recompute pass reaches (battle area,
 * breeding, hand, trash, face-up security, a mid-resolution Option) — the superset
 * `findInstance` does NOT cover (findInstance is scoped to what `activateEffect` needs:
 * a permanent's own stack/linked cards, or a loose hand/trash card). Used by
 * `fireSubTrigger`'s context builder to bind `ctx.source` for an anchor-less watcher
 * (`SubTriggerInstall.sourceInstanceId`) installed by a hand/trash-resident card.
 */
export declare function findLooseInstance(engine: GameEngine, instanceId: string): CardInstance | undefined;
export declare function instanceOnPermanent(engine: GameEngine, permanent: Permanent, instanceId: string): CardInstance | undefined;
//# sourceMappingURL=lookup.d.ts.map