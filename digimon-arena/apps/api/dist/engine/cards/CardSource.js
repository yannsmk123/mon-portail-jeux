import { sourceRuntimeObjectRegistries } from "#api/engine/snapshot/context/sourceRuntimeObjectRegistries";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
import { definitionOf, hasColor as defHasColor } from "./cardData.js";
/**
 * Build the concrete CardSource for a specific CardInstance (the analogue of the
 * source `CardSource`, card-module contract). The static half (cardId,
 * ownerSeat, definition, hasColor) is resolved here from the card-data-model; the
 * placement/turn half delegates to the injected CardStateLookup.
 *
 * Pure and testable: given an instance and a lookup it constructs a value object;
 * it mutates nothing.
 */
export function createCardSource(instance, lookup) {
    if (typeof instance.cardId !== "string") {
        throw new Error(`createCardSource: instance ${instance.instanceId} has non-string cardId ` +
            `(${typeof instance.cardId}): ${JSON.stringify(instance.cardId)}`);
    }
    const definition = definitionOf(instance.cardId);
    const instanceId = instance.instanceId;
    const ownerSeat = instance.ownerSeat;
    const source = {
        instanceId,
        cardId: instance.cardId,
        ownerSeat,
        definition,
        permanent: () => lookup.permanentOf(instanceId),
        isOnBattleArea: () => lookup.isOnBattleArea(instanceId),
        isOnBreedingArea: () => lookup.isOnBreedingArea?.(instanceId) ?? false,
        isInTrash: () => lookup.isInTrash?.(instanceId) ?? false,
        isInHand: () => lookup.isInHand?.(instanceId) ?? false,
        isInSecurity: () => lookup.isInSecurity?.(instanceId) ?? false,
        isOwnersTurn: () => lookup.isSeatsTurn(ownerSeat),
        hasColor: (color) => defHasColor(definition, color),
    };
    if (lookup.runtimeObjects !== undefined) {
        lookup.runtimeObjects.track({ value: source, key: EngineRuntimeObjectKind.CARD_SOURCE.value });
        sourceRuntimeObjectRegistries.set(source, lookup.runtimeObjects);
    }
    return source;
}
