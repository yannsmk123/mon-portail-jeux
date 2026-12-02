import { rankStandingsRows } from "#api/tournaments/standings/rankStandingsRows";
// Standings are a pure projection of an immutable result ledger. Nothing here
// reads or writes mutable counters, a database, or a clock: the same ledger and
// the same ruleset always produce byte-identical rows.
//
// Ledger conventions this projection assumes (the ledger writer owns them, the
// projection only reads them):
//
// - one entry per participant per resolved match, so a two-player match writes
//   two entries (`win`/`loss`, `draw`/`draw`, `double_loss`/`double_loss`,
//   `concession` for the conceder and `win` for the opponent, `no_show_loss`
//   for the absentee and `win` for the player who showed up);
// - a bye writes a single entry with `opponentId: null` and `outcome: "bye"`;
// - `opponentKind` records what the opponent was (`human` or `bot`) and is
//   `null` exactly when `opponentId` is `null`.
// Tournament Rules Manual section 5.4: rates below 0.33 are treated as 0.33
// when they feed an opponent's average. Used only when the ruleset does not
// carry its own `standings.winRateFloor`.
export const MATCH_WIN_RATE_FLOOR = 0.33;
const RESOLVABLE_TIEBREAKERS = new Set([
    "points",
    "match_win_rate",
    "opponent_match_win_rate",
    "opponent_opponent_match_win_rate",
    "head_to_head",
    "match_wins",
    "game_win_rate",
    "game_difference",
    "opponent_points",
    "defeated_opponent_points",
    "last_opponent_rank",
    "judge_random_draw",
]);
const UNRESOLVABLE_TIEBREAKERS = new Set(["extra_match"]);
export class UnknownTiebreakerError extends Error {
    constructor(tiebreaker) {
        super(`Unknown standings tiebreaker "${tiebreaker}". Known criteria: ${[
            ...RESOLVABLE_TIEBREAKERS,
            ...UNRESOLVABLE_TIEBREAKERS,
        ].join(", ")}.`);
        this.tiebreaker = tiebreaker;
        this.name = "UnknownTiebreakerError";
    }
}
function outcomePoints(outcome, scoring) {
    switch (outcome) {
        case "win":
            return scoring.winPoints;
        case "bye":
            return scoring.byePoints;
        case "draw":
            return scoring.drawPoints;
        case "loss":
        case "double_loss":
        case "no_show_loss":
        case "concession":
            return scoring.lossPoints;
    }
}
function isLossOutcome(outcome) {
    return outcome === "loss" || outcome === "double_loss" || outcome === "no_show_loss" || outcome === "concession";
}
function parseTiebreakers(configured) {
    return configured.map((tiebreaker) => {
        const candidate = tiebreaker;
        if (RESOLVABLE_TIEBREAKERS.has(candidate) || UNRESOLVABLE_TIEBREAKERS.has(candidate)) {
            return candidate;
        }
        throw new UnknownTiebreakerError(tiebreaker);
    });
}
function emptyAccumulator(id, seed) {
    return {
        id,
        seed,
        points: 0,
        wins: 0,
        losses: 0,
        draws: 0,
        byes: 0,
        ratedRounds: 0,
        ratedPoints: 0,
        ratedOpponents: [],
        defeatedOpponentIds: [],
        gamesWon: 0,
        gamesLost: 0,
        botOpponentMatches: 0,
    };
}
function collectAccumulators(input) {
    const accumulators = new Map();
    for (const participant of input.participants ?? []) {
        accumulators.set(participant.id, emptyAccumulator(participant.id, participant.seed));
    }
    for (const entry of input.ledger) {
        let accumulator = accumulators.get(entry.participantId);
        if (!accumulator) {
            accumulator = emptyAccumulator(entry.participantId, null);
            accumulators.set(entry.participantId, accumulator);
        }
        const points = outcomePoints(entry.outcome, input.standings);
        accumulator.points += points;
        if (entry.outcome === "bye") {
            accumulator.byes += 1;
            continue;
        }
        accumulator.ratedRounds += 1;
        accumulator.ratedPoints += points;
        if (entry.opponentId !== null) {
            accumulator.ratedOpponents.push({ id: entry.opponentId, kind: entry.opponentKind });
        }
        if (entry.opponentKind === "bot") {
            accumulator.botOpponentMatches += 1;
        }
        accumulator.gamesWon += entry.gamesWon ?? 0;
        accumulator.gamesLost += entry.gamesLost ?? 0;
        if (entry.outcome === "win" && entry.opponentId !== null)
            accumulator.defeatedOpponentIds.push(entry.opponentId);
        if (entry.outcome === "win")
            accumulator.wins += 1;
        else if (entry.outcome === "draw")
            accumulator.draws += 1;
        else if (isLossOutcome(entry.outcome))
            accumulator.losses += 1;
    }
    return accumulators;
}
// Manual section 5.4: match points without byes / (rounds played without byes x 3),
// where 3 is the points a win is worth. Reading the denominator from `winPoints`
// keeps a custom ruleset's scale consistent instead of hardcoding 3.
//
// Unfloored on purpose. The floor exists so that a crushed opponent does not
// drag their rivals' OMW% down; applying it to the player's own rate instead
// erases real differences between weak records -- 1 draw in 4 rounds (0.083)
// and 1 draw in 3 (0.111) would both read 0.33 and tie. The floor belongs on
// the values fed into the opponent averages, and nowhere else.
function rawMatchWinRate(accumulator, scoring) {
    const maximumPerRound = scoring.winPoints;
    if (accumulator.ratedRounds === 0 || maximumPerRound <= 0)
        return 0;
    return accumulator.ratedPoints / (accumulator.ratedRounds * maximumPerRound);
}
function lastOpponentOf(ledger) {
    const latest = new Map();
    for (const entry of ledger) {
        if (entry.opponentId === null)
            continue;
        const current = latest.get(entry.participantId);
        if (!current || entry.roundNumber > current.round) {
            latest.set(entry.participantId, { round: entry.roundNumber, opponentId: entry.opponentId });
        }
    }
    return new Map([...latest].map(([participantId, { opponentId }]) => [participantId, opponentId]));
}
function gameWinRate(accumulator) {
    const games = accumulator.gamesWon + accumulator.gamesLost;
    return games === 0 ? 0 : accumulator.gamesWon / games;
}
function averageOfOpponents(accumulator, accumulators, includeBots, floor, rateOf) {
    let total = 0;
    let counted = 0;
    let unratedMatches = 0;
    for (const ratedOpponent of accumulator.ratedOpponents) {
        if (!includeBots && ratedOpponent.kind === "bot")
            continue;
        const opponent = accumulators.get(ratedOpponent.id);
        // An opponent absent from both the ledger and the roster cannot be rated.
        // It is skipped rather than scored as a floor, so a data gap never silently
        // deflates someone's tiebreaker -- and counted, so it is never invisible.
        if (!opponent) {
            unratedMatches += 1;
            continue;
        }
        total += rateOf(opponent);
        counted += 1;
    }
    // No rated opponent (all byes, or every opponent excluded) resolves to the
    // floor, the same value a winless opponent would contribute.
    return { rate: counted === 0 ? floor : total / counted, unratedMatches };
}
export function computeStandingsReport(input) {
    const tiebreakers = parseTiebreakers(input.standings.tiebreakers);
    const includeBots = input.options?.includeBotOpponentsInOpponentRates ?? false;
    // The floor is ruleset data, not a constant: presets carry it so an event can
    // be run under a different one without editing this module.
    const floor = input.standings.winRateFloor ?? MATCH_WIN_RATE_FLOOR;
    const accumulators = collectAccumulators(input);
    const matchWinRates = new Map();
    const flooredRates = new Map();
    for (const [id, accumulator] of accumulators) {
        const rate = rawMatchWinRate(accumulator, input.standings);
        matchWinRates.set(id, rate);
        flooredRates.set(id, Math.max(floor, rate));
    }
    const opponentMatchWinRates = new Map();
    const unratedOpponentMatches = new Map();
    for (const [id, accumulator] of accumulators) {
        const average = averageOfOpponents(accumulator, accumulators, includeBots, floor, (opponent) => flooredRates.get(opponent.id) ?? floor);
        opponentMatchWinRates.set(id, average.rate);
        unratedOpponentMatches.set(id, average.unratedMatches);
    }
    const opponentOpponentMatchWinRates = new Map();
    for (const [id, accumulator] of accumulators) {
        opponentOpponentMatchWinRates.set(id, averageOfOpponents(accumulator, accumulators, includeBots, floor, (opponent) => opponentMatchWinRates.get(opponent.id) ?? floor).rate);
    }
    const pointsOf = (id) => accumulators.get(id)?.points ?? 0;
    const rows = [...accumulators.values()].map((accumulator) => ({
        participantId: accumulator.id,
        rank: 0,
        points: accumulator.points,
        matchWinRate: matchWinRates.get(accumulator.id) ?? 0,
        flooredMatchWinRate: flooredRates.get(accumulator.id) ?? floor,
        opponentMatchWinRate: opponentMatchWinRates.get(accumulator.id) ?? floor,
        opponentOpponentMatchWinRate: opponentOpponentMatchWinRates.get(accumulator.id) ?? floor,
        gameWinRate: gameWinRate(accumulator),
        gameDifference: accumulator.gamesWon - accumulator.gamesLost,
        opponentPoints: accumulator.ratedOpponents.reduce((total, opponent) => total + pointsOf(opponent.id), 0),
        defeatedOpponentPoints: accumulator.defeatedOpponentIds.reduce((total, id) => total + pointsOf(id), 0),
        lastOpponentRank: null,
        wins: accumulator.wins,
        losses: accumulator.losses,
        draws: accumulator.draws,
        byes: accumulator.byes,
        seed: accumulator.seed,
        ratedRounds: accumulator.ratedRounds,
        ratedPoints: accumulator.ratedPoints,
        botOpponentMatches: accumulator.botOpponentMatches,
        unratedOpponentMatches: unratedOpponentMatches.get(accumulator.id) ?? 0,
    }));
    if (tiebreakers.includes("last_opponent_rank")) {
        const provisional = rankStandingsRows({
            rows,
            ledger: input.ledger,
            tiebreakers: tiebreakers.filter((tiebreaker) => tiebreaker !== "last_opponent_rank"),
            drawSeed: input.drawSeed ?? "",
        });
        const provisionalRank = new Map(provisional.map((row, index) => [row.participantId, index + 1]));
        const lastOpponents = lastOpponentOf(input.ledger);
        for (const row of rows) {
            const opponentId = lastOpponents.get(row.participantId);
            row.lastOpponentRank = opponentId === undefined ? null : (provisionalRank.get(opponentId) ?? null);
        }
    }
    const ranked = rankStandingsRows({ rows, ledger: input.ledger, tiebreakers, drawSeed: input.drawSeed ?? "" });
    ranked.forEach((row, index) => {
        row.rank = index + 1;
    });
    return {
        rows: ranked,
        unresolvedTiebreakers: tiebreakers.filter((tiebreaker) => UNRESOLVABLE_TIEBREAKERS.has(tiebreaker)),
        botOpponentsIncluded: includeBots,
    };
}
export function computeStandings(input) {
    return computeStandingsReport(input).rows.map((row) => ({
        participantId: row.participantId,
        rank: row.rank,
        points: row.points,
        matchWinRate: row.matchWinRate,
        opponentMatchWinRate: row.opponentMatchWinRate,
        wins: row.wins,
        losses: row.losses,
        draws: row.draws,
        byes: row.byes,
        gameWinRate: row.gameWinRate,
        opponentOpponentMatchWinRate: row.opponentOpponentMatchWinRate,
        opponentPoints: row.opponentPoints,
        defeatedOpponentPoints: row.defeatedOpponentPoints,
        gameDifference: row.gameDifference,
        ...(row.lastOpponentRank === null ? {} : { lastOpponentRank: row.lastOpponentRank }),
    }));
}
