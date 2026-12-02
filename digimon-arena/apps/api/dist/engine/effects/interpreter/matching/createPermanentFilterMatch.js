import { isPermanentUnaffectable, permanentMatchesFilter } from "#api/engine/effects/interpreter/matching/permanent";
export function createPermanentFilterMatch({ ctx, filter, sourceKinds, }) {
    return (permanentId) => {
        const permanent = ctx.game.permanentById(permanentId);
        return (permanent !== undefined &&
            (filter === undefined || permanentMatchesFilter(ctx, permanent, filter, ctx.source)) &&
            (sourceKinds === undefined || !isPermanentUnaffectable(ctx, ctx.source, permanent, sourceKinds)));
    };
}
