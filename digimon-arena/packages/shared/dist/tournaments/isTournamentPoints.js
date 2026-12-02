import { MAX_TOURNAMENT_POINTS } from "#shared/tournaments/TournamentPoints";
function isPointValue(value) {
    return Number.isInteger(value) && value >= 0 && value <= MAX_TOURNAMENT_POINTS;
}
export function isTournamentPoints(value) {
    if (typeof value !== "object" || value === null)
        return false;
    const { win, draw, loss } = value;
    return isPointValue(win) && isPointValue(draw) && isPointValue(loss) && win > draw && draw >= loss;
}
//# sourceMappingURL=isTournamentPoints.js.map