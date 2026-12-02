import { createDeterministicRandom, shuffle } from "#api/tournaments/pairing/deterministicRandom";
export function rankStandingsRows({ rows, ledger, tiebreakers, drawSeed }) {
    const winsByPair = countWinsByPair(ledger);
    const chain = ["points", ...tiebreakers];
    let groups = [[...rows].sort(compareBySeedThenId)];
    for (const tiebreaker of chain) {
        groups = groups.flatMap((group) => splitGroup({ group, tiebreaker, winsByPair, drawSeed }));
    }
    return groups.flat();
}
function splitGroup({ group, tiebreaker, winsByPair, drawSeed }) {
    if (group.length < 2) {
        return [group];
    }
    switch (tiebreaker) {
        case "points":
            return splitByValue(group, (row) => row.points);
        case "match_win_rate":
            return splitByValue(group, (row) => row.matchWinRate);
        case "opponent_match_win_rate":
            return splitByValue(group, (row) => row.opponentMatchWinRate);
        case "opponent_opponent_match_win_rate":
            return splitByValue(group, (row) => row.opponentOpponentMatchWinRate);
        case "head_to_head":
            return splitByHeadToHead(group, winsByPair);
        case "match_wins":
            return splitByValue(group, (row) => row.wins);
        case "game_win_rate":
            return splitByValue(group, (row) => row.gameWinRate);
        case "game_difference":
            return splitByValue(group, (row) => row.gameDifference);
        case "opponent_points":
            return splitByValue(group, (row) => row.opponentPoints);
        case "defeated_opponent_points":
            return splitByValue(group, (row) => row.defeatedOpponentPoints);
        case "last_opponent_rank":
            return splitByValue(group, (row) => row.lastOpponentRank === null ? Number.NEGATIVE_INFINITY : -row.lastOpponentRank);
        case "judge_random_draw":
            return drawGroup(group, drawSeed);
        case "extra_match":
            return [group];
    }
}
function splitByValue(group, getValue) {
    const sorted = [...group].sort((left, right) => getValue(right) - getValue(left));
    const groups = [];
    let current = [];
    let currentValue = null;
    for (const row of sorted) {
        const value = getValue(row);
        if (value !== currentValue) {
            current = [];
            groups.push(current);
            currentValue = value;
        }
        current.push(row);
    }
    return groups;
}
function splitByHeadToHead(group, winsByPair) {
    const groups = [];
    let remaining = group;
    while (remaining.length > 1) {
        const leader = findHeadToHeadLeader(remaining, winsByPair);
        if (!leader) {
            break;
        }
        groups.push([leader]);
        remaining = remaining.filter((row) => row !== leader);
    }
    groups.push(remaining);
    return groups;
}
function findHeadToHeadLeader(group, winsByPair) {
    return group.find((candidate) => group.every((other) => other === candidate ||
        hasBeaten({ winnerId: candidate.participantId, loserId: other.participantId, winsByPair })));
}
function hasBeaten({ winnerId, loserId, winsByPair }) {
    const wins = winsByPair.get(winnerId)?.get(loserId) ?? 0;
    const losses = winsByPair.get(loserId)?.get(winnerId) ?? 0;
    return wins > losses;
}
function countWinsByPair(ledger) {
    const winsByPair = new Map();
    for (const entry of ledger) {
        if (entry.outcome !== "win" || entry.opponentId === null) {
            continue;
        }
        const opponents = winsByPair.get(entry.participantId) ?? new Map();
        opponents.set(entry.opponentId, (opponents.get(entry.opponentId) ?? 0) + 1);
        winsByPair.set(entry.participantId, opponents);
    }
    return winsByPair;
}
function drawGroup(group, drawSeed) {
    const byId = [...group].sort(compareById);
    const random = createDeterministicRandom(`${drawSeed}:${byId.map((row) => row.participantId).join(",")}`);
    return shuffle(byId, random).map((row) => [row]);
}
function compareById(left, right) {
    if (left.participantId === right.participantId) {
        return 0;
    }
    return left.participantId < right.participantId ? -1 : 1;
}
function compareBySeedThenId(left, right) {
    if (left.seed !== right.seed) {
        if (left.seed === null) {
            return 1;
        }
        if (right.seed === null) {
            return -1;
        }
        return left.seed - right.seed;
    }
    return compareById(left, right);
}
