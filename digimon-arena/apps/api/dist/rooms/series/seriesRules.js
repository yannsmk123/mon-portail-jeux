import { SERIES_MAX_GAMES, seriesWinsRequired } from "@aegis/shared";
export function winsOf(results, seat) {
    return results.filter((result) => result === seat).length;
}
/**
 * Whether the series goes on after `results`. Draws count for nobody, so a series that reaches
 * {@link SERIES_MAX_GAMES} without a seat reaching the required wins goes to whoever leads, and
 * is drawn when nobody does.
 */
export function seriesVerdict(bestOf, results) {
    const required = seriesWinsRequired(bestOf);
    const wins = [winsOf(results, 0), winsOf(results, 1)];
    if (wins[0] >= required)
        return { kind: "won", winnerSeat: 0 };
    if (wins[1] >= required)
        return { kind: "won", winnerSeat: 1 };
    if (results.length < SERIES_MAX_GAMES)
        return { kind: "continue" };
    if (wins[0] === wins[1])
        return { kind: "draw" };
    return { kind: "won", winnerSeat: wins[0] > wins[1] ? 0 : 1 };
}
/** The loser picks the next turn order. After a draw, the seat that went second picks. */
export function turnOrderChooser(lastResult, lastFirstSeat) {
    if (lastResult === -1)
        return (1 - lastFirstSeat);
    return (1 - lastResult);
}
