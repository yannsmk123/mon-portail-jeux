import { type Seat } from "@aegis/shared";
import type { GameEngine } from "../../engine/GameEngine.js";
import type { TrainingAction } from "./actions.js";
/**
 * The validator owns aliases, substitution, recipe slots, source zones and their quotas.
 * Invalid-material prefixes cannot become valid by adding more cards; unaffordable ones can.
 * No legal subset is truncated, and the validator canonicalizes material stack order.
 */
export declare function digiXrosMainActions(engine: GameEngine, seat: Seat, options?: {
    validationBudget?: number;
}): TrainingAction[];
//# sourceMappingURL=digiXros.d.ts.map