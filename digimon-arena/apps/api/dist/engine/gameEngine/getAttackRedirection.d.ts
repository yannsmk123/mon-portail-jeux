import type { AttackRedirection } from "@aegis/shared/schema/AttackRedirection";
import type { Permanent } from "@aegis/shared/schema/Permanent";
import type { GameEngine } from "#api/engine/GameEngine";
type Params = {
    engine: GameEngine;
    attacker: Permanent;
    targetPermanentId?: string;
};
export declare function getAttackRedirection({ engine, attacker, targetPermanentId }: Params): AttackRedirection;
export {};
//# sourceMappingURL=getAttackRedirection.d.ts.map