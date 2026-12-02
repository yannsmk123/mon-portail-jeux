import { digiXrosZoneExpanderFor } from "@aegis/shared/cards/zoneExpanders";
export function isDigiXrosPickerReplacement({ cardId, action }) {
    return (action.kind === "Replacement" &&
        action.event === "wouldBePlayed" &&
        digiXrosZoneExpanderFor(cardId) !== undefined &&
        action.actions?.some((nested) => nested.kind === "PlaceUnder" && nested.asDigiXrosMaterial === true) === true);
}
