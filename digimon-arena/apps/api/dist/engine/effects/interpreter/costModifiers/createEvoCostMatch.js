import { definitionMatches } from "#api/engine/effects/interpreter/matching/definition";
import { permanentMatchesFilter } from "#api/engine/effects/interpreter/matching/permanent";
import { canSuspendForCost } from "#api/engine/effects/interpreter/cost/canPay";
export function createEvoCostMatch({ ctx, action, filter, selfRef, setMode, }) {
    const selfCardId = ctx.source.cardId;
    return (m) => {
        if (action.restriction === "suspendThisTamer") {
            const tamer = ctx.source.permanent();
            if (tamer === undefined || tamer.inBreeding || !canSuspendForCost(ctx, tamer))
                return false;
        }
        if (selfRef) {
            const self = ctx.source.permanent();
            if (self === undefined) {
                if (m.into === undefined || m.into.cardId !== selfCardId)
                    return false;
                if (m.target.controllerSeat !== ctx.source.ownerSeat)
                    return false;
                if (m.target.inBreeding && !setMode)
                    return false;
                if (action.sourceFilter !== undefined &&
                    !permanentMatchesFilter(ctx, m.target, action.sourceFilter, ctx.source)) {
                    return false;
                }
                return true;
            }
            if (self.permanentId !== m.target.permanentId)
                return false;
            if (action.into !== undefined) {
                if (m.into === undefined)
                    return false;
                if (!definitionMatches(action.into, m.into))
                    return false;
            }
            return true;
        }
        if (action.into !== undefined) {
            if (m.into === undefined)
                return false;
            if (!definitionMatches(action.into, m.into))
                return false;
        }
        return permanentMatchesFilter(ctx, m.target, filter, ctx.source);
    };
}
