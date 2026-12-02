import { type MatchBestOf, type Seat } from "@aegis/shared";
/** A finished game: the winning seat, or -1 for a draw. */
export type GameResult = Seat | -1;
export type SeriesVerdict = {
    kind: "continue";
} | {
    kind: "won";
    winnerSeat: Seat;
} | {
    kind: "draw";
};
export declare function winsOf(results: readonly GameResult[], seat: Seat): number;
/**
 * Whether the series goes on after `results`. Draws count for nobody, so a series that reaches
 * {@link SERIES_MAX_GAMES} without a seat reaching the required wins goes to whoever leads, and
 * is drawn when nobody does.
 */
export declare function seriesVerdict(bestOf: MatchBestOf, results: readonly GameResult[]): SeriesVerdict;
/** The loser picks the next turn order. After a draw, the seat that went second picks. */
export declare function turnOrderChooser(lastResult: GameResult, lastFirstSeat: Seat): Seat;
//# sourceMappingURL=seriesRules.d.ts.map