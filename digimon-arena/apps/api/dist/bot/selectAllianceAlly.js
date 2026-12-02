export function selectAllianceAlly({ view, attackerId, eligibleAllyIds, }) {
    if (view.opponentBoard.length === 0)
        return undefined;
    return view.board.reduce((best, ally) => {
        if (ally.permanentId === attackerId ||
            ally.suspended ||
            ally.inBreeding ||
            ally.cannotSuspend ||
            (eligibleAllyIds === undefined && ally.dp <= 0) ||
            (eligibleAllyIds !== undefined && !eligibleAllyIds.includes(ally.permanentId)))
            return best;
        return best === undefined || ally.dp > best.dp ? ally : best;
    }, undefined);
}
