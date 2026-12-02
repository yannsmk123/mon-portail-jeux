import type { CardDefinition } from "@aegis/shared/cards/types";
import type { Seat } from "@aegis/shared/schema/enums";
import type { CostModifierMatchParams } from "#api/engine/effects/interpreter/costModifiers/CostModifierMatchParams";
export declare function createPlayCostDefinitionMatch({ ctx, filter, selfRef, seats, }: CostModifierMatchParams): (facts: {
    def: CardDefinition;
    controllerSeat: Seat;
}) => boolean;
//# sourceMappingURL=createPlayCostDefinitionMatch.d.ts.map