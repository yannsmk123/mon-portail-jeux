import { permanentMatchesFilter } from "../matching/permanent.js";
export function stackHostMatches(ctx, hostFilter, hostPermanentId) {
    if (hostFilter === undefined || hostPermanentId === undefined)
        return true;
    if (hostFilter.sourceRef === "triggerSubject") {
        const triggerSubjectId = ctx.trigger.subjectPermanentId ?? ctx.trigger.attackerPermanentId ?? ctx.trigger.deletedPermanentId;
        return hostPermanentId === triggerSubjectId;
    }
    if (hostFilter.isSelfRef === true) {
        return ctx.source.permanent()?.permanentId === hostPermanentId;
    }
    const boundRef = hostFilter.boundRef;
    if (boundRef !== undefined) {
        return ctx.selections?.get(boundRef) === hostPermanentId;
    }
    const host = ctx.game.permanentById(hostPermanentId);
    return host === undefined || permanentMatchesFilter(ctx, host, hostFilter, ctx.source);
}
