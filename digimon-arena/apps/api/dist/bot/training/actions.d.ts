import { type Intent, type Seat } from "@aegis/shared";
import type { GameEngine } from "../../engine/GameEngine.js";
import { type AssemblyMaterialCandidate } from "./assembly.js";
import type { ActivationMemoryCost } from "#api/engine/effects/ActivationMemoryCost";
export interface TrainingAction {
    intent: Intent;
    label: string;
    sourceId?: string;
    targetId?: string;
    projectedCost?: number;
    activationMemoryCost?: ActivationMemoryCost;
    /** Physical material identities for compound declarations; encoded only through visible card state. */
    materialIds?: readonly string[];
    /** Materials are chosen in follow-up windows; `intent` holds one valid recipe for legality only. */
    assembly?: {
        cardId: string;
        candidates: AssemblyMaterialCandidate[];
    };
}
export declare function breedingActions(engine: GameEngine, seat: Seat): TrainingAction[];
/** Match the real main-verb handlers, including alternate costs and breeding effects. */
export declare function mainActions(engine: GameEngine, seat: Seat, options?: {
    includeSpecialActions?: boolean;
    digiXrosValidationBudget?: number;
}): TrainingAction[];
/** Do not ask a synchronous external policy while async entry/effect work still owns the turn. */
export declare function mainActionReady(engine: GameEngine): boolean;
//# sourceMappingURL=actions.d.ts.map