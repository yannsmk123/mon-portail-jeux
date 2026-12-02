import type { PrimitivesEngine } from "./types.js";
import { Permanent, CardInstance } from "@aegis/shared";
import type { CardDefinition, PlayerState } from "@aegis/shared";
/**
 * Putting a card on the board: what counts as a permanent, and where a new one goes.
 */
/** -1 sentinel (no play cost) is paid as 0 (source HasPlayCost). */
export declare function normalizeCost(playCost: number): number;
/** A Digimon, Tamer, or DigiEgg is a field permanent kind (source IsPermanent). */
export declare function isPermanentKind(definition: CardDefinition): boolean;
/**
 * Create a new battle-area Permanent for `instance` and append it to `owner`'s battle
 * area. DP is seeded from the definition for Digimon (0 otherwise). Mirrors the
 * placement half of rule implementation (and matches the play-card action's placePermanent
 * so the two cannot diverge).
 */
export declare function placePermanent(engine: PrimitivesEngine, owner: PlayerState, instance: CardInstance, definition: CardDefinition, suspended: boolean): Permanent;
//# sourceMappingURL=cardPlacement.d.ts.map