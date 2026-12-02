import type { CardDefinition } from "@aegis/shared/cards/types";
import type { Permanent } from "@aegis/shared/schema/Permanent";
import type { CostModifierMatchParams } from "#api/engine/effects/interpreter/costModifiers/CostModifierMatchParams";
export declare function createEvoCostMatch({ ctx, action, filter, selfRef, setMode, }: CostModifierMatchParams): (m: {
    target: Permanent;
    into?: CardDefinition;
}) => boolean;
//# sourceMappingURL=createEvoCostMatch.d.ts.map