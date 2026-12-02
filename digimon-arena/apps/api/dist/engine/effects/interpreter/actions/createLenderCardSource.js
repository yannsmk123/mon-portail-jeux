import { lenderCardSourcePayloads } from "#api/engine/effects/interpreter/actions/lenderCardSourcePayloads";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
export function createLenderCardSource({ game, payload }) {
    const { instanceId, cardId, ownerSeat, permanentId } = payload;
    const definition = game.definitionOf({ cardId });
    const source = {
        instanceId,
        cardId,
        ownerSeat,
        definition,
        permanent: () => game.permanentById(permanentId),
        isOnBattleArea: () => game.permanentById(permanentId) !== undefined,
        isOwnersTurn: () => game.state.turnSeat === ownerSeat,
        hasColor: (color) => definition.colors.includes(color),
    };
    lenderCardSourcePayloads.set(source, { ...payload });
    game.runtimeObjects?.track({ value: source, key: EngineRuntimeObjectKind.LENDER_CARD_SOURCE.value });
    return source;
}
