import { CostModifierCallbackField } from "#api/engine/effects/interpreter/costModifiers/CostModifierCallbackField";
import { createEvoCostMatch } from "#api/engine/effects/interpreter/costModifiers/createEvoCostMatch";
import { createPlayCostDefinitionMatch } from "#api/engine/effects/interpreter/costModifiers/createPlayCostDefinitionMatch";
import { createSuspendTamerConsume } from "#api/engine/effects/interpreter/costModifiers/createSuspendTamerConsume";
const CREATORS = {
    [CostModifierCallbackField.EVO_COST_MATCH.value]: createEvoCostMatch,
    [CostModifierCallbackField.PLAY_COST_MATCH.value]: createPlayCostDefinitionMatch,
    [CostModifierCallbackField.SUSPEND_TAMER_CONSUME.value]: createSuspendTamerConsume,
};
export function createCostModifierCallback(payload) {
    if (payload === null || typeof payload !== "object") {
        throw new Error("Invalid cost modifier callback payload");
    }
    const { params, field } = payload;
    if (params === null ||
        typeof params !== "object" ||
        params.ctx === null ||
        typeof params.ctx !== "object" ||
        params.action?.kind !== "CostModifier" ||
        params.filter === null ||
        typeof params.filter !== "object" ||
        typeof params.selfRef !== "boolean" ||
        typeof params.setMode !== "boolean" ||
        !Array.isArray(params.seats) ||
        !Object.hasOwn(CREATORS, field)) {
        throw new Error("Invalid cost modifier callback payload");
    }
    return CREATORS[field](params);
}
