import { isPermanentUnaffectable, permanentMatchesFilterAs } from "#api/engine/effects/interpreter/matching/permanent";
export function createTamerAsDigimonMatch({ ctx, filter, sourceKinds, present, }) {
    return (permanentId, asDigimon) => {
        const permanent = ctx.game.permanentById(permanentId);
        return (permanent !== undefined &&
            (present === undefined || present.has(permanentId)) &&
            permanentMatchesFilterAs(ctx, permanent, filter, ctx.source, asDigimon) &&
            !isPermanentUnaffectable(ctx, ctx.source, permanent, sourceKinds));
    };
}
