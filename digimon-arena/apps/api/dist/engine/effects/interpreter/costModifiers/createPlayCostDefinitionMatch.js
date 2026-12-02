import { definitionMatches } from "#api/engine/effects/interpreter/matching/definition";
export function createPlayCostDefinitionMatch({ ctx, filter, selfRef, seats, }) {
    const selfCardId = ctx.source.cardId;
    return (facts) => {
        if (!seats.includes(facts.controllerSeat))
            return false;
        if (selfRef) {
            return facts.controllerSeat === ctx.source.ownerSeat && facts.def.cardId === selfCardId;
        }
        return definitionMatches(filter, facts.def);
    };
}
