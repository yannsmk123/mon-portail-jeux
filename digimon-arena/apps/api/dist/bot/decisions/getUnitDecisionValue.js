import { CardKind } from "@aegis/shared/schema/enums";
import { bodyValue } from "#api/bot/evaluate";
const TAMER_BASE_VALUE = 3;
export function getUnitDecisionValue({ unit }) {
    const definition = unit.definition;
    if (definition !== undefined && definition.kinds.includes(CardKind.Tamer)) {
        return TAMER_BASE_VALUE + Math.max(0, definition.playCost) / 5;
    }
    return bodyValue(unit);
}
