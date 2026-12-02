import { createDeterministicRandom, shuffle } from "./deterministicRandom.js";
// Budget for finding *an* assignment, counted in candidate attempts and shared
// across every deepening level and bye candidate in the round. A clean descent
// for 128 participants costs 64 attempts, so this leaves room for deep
// backtracking before the search gives up.
export const MAX_SEARCH_STEPS = 200_000;
// Cap on a single (rematch limit, bye) attempt. Without it, one hopeless level
// of the deepening loop can eat the whole round budget: proving that a heavily
// saturated field admits no k-rematch assignment is combinatorial. Capping each
// attempt keeps the loop moving to the level that does have an answer.
export const MAX_ATTEMPT_STEPS = 4_000;
// Extra attempts spent, after an assignment is found, looking for one with a
// smaller total score difference. Bounded separately so a large field does not
// pay the full feasibility budget on cosmetic improvement.
export const MAX_IMPROVEMENT_STEPS = 20_000;
// How many deepening levels may hit their cap before the loop stops climbing.
// A level that caps out means the field is saturated enough that proving a
// given rematch count impossible is expensive; the next level up is no easier,
// so grinding through dozens of them buys nothing. After this many, the search
// takes the unrestricted assignment and says so via `budgetExhausted`.
export const MAX_CAPPED_LEVELS = 2;
export function pairSwissRound(input) {
    const validation = validate(input);
    if (validation)
        return { ok: false, error: validation };
    // Sorting first makes the result a function of the roster, not of the order
    // the caller happened to build its array in: the round-1 shuffle is seeded,
    // but a shuffle of a differently ordered array is a different permutation.
    const canonical = [...input.participants].sort(compareForPairing);
    const order = input.roundNumber === 1 ? shuffle(canonical, createDeterministicRandom(`${input.seed}:round:1`)) : canonical;
    const hasMet = buildHasMet(order);
    const solution = solve(order, hasMet);
    const pairings = solution.assignment.pairs.map(([left, right]) => ({
        participant0Id: left.id,
        participant1Id: right.id,
        reason: reasonFor(left, right, hasMet(left, right)),
    }));
    return {
        ok: true,
        result: {
            roundNumber: input.roundNumber,
            pairings,
            bye: solution.bye === null
                ? null
                : {
                    participantId: solution.bye.id,
                    reason: solution.bye.byeCount === 0 ? "bye_no_prior_bye" : "bye_repeat",
                },
            rematchRelaxed: solution.assignment.rematches > 0,
            rematchCount: solution.assignment.rematches,
            pairDownCount: pairings.filter((pairing) => pairing.reason === "pair_down").length,
            scoreDifference: solution.assignment.scoreDifference,
            scoreDifferenceOptimal: solution.scoreDifferenceOptimal,
            budgetExhausted: solution.budgetExhausted,
            searchSteps: solution.steps,
        },
    };
}
function validate(input) {
    if (!Number.isInteger(input.roundNumber) || input.roundNumber < 1) {
        return {
            code: "invalid_round_number",
            message: `Round number must be a positive integer, got ${input.roundNumber}.`,
        };
    }
    if (input.participants.length === 0) {
        return { code: "no_participants", message: "Cannot pair a round with no participants." };
    }
    const seen = new Set();
    for (const participant of input.participants) {
        if (seen.has(participant.id)) {
            return {
                code: "duplicate_participant",
                message: `Participant "${participant.id}" appears more than once.`,
            };
        }
        seen.add(participant.id);
    }
    return null;
}
// The total order behind constraints 1 and 6.
function compareForPairing(left, right) {
    if (left.points !== right.points)
        return right.points - left.points;
    if (left.seed !== right.seed) {
        if (left.seed === null)
            return 1;
        if (right.seed === null)
            return -1;
        return left.seed - right.seed;
    }
    return left.id < right.id ? -1 : 1;
}
function buildHasMet(order) {
    const opponents = new Map();
    for (const participant of order) {
        opponents.set(participant.id, new Set(participant.opponentIds));
    }
    return (left, right) => opponents.get(left.id)?.has(right.id) ?? false;
}
// Constraint 4: only participants tied on the fewest byes are eligible, so a
// second bye is impossible while anyone still has none. They are tried
// lowest-ranked first, the conventional Swiss choice.
function byeCandidates(order) {
    if (order.length % 2 === 0)
        return [];
    const fewest = Math.min(...order.map((participant) => participant.byeCount));
    return [...order].reverse().filter((participant) => participant.byeCount === fewest);
}
function reasonFor(left, right, isRematch) {
    // A rematch is the most exceptional thing about a pairing, so it wins the
    // label even when the pair also crossed score groups; `pairDownCount` still
    // counts the crossing separately for audit.
    if (isRematch)
        return "rematch_unavoidable";
    return left.points === right.points ? "same_score" : "pair_down";
}
// Iterative deepening on the allowed rematch count. Level k is tried for every
// eligible bye in rank order before level k + 1 is considered, which is what
// keeps constraint 2 (avoid rematches) above constraint 4 (who gets the bye).
// The first level that yields an assignment therefore uses the fewest rematches
// any legal round can.
//
// The one exception is a level that hit a cap instead of finishing: it might
// have held an assignment the search never reached, so the level above it is
// not provably minimal. That is exactly what `budgetExhausted` reports -- when
// it is false, the rematch count IS the minimum.
function solve(order, hasMet) {
    const byeOptions = order.length % 2 === 0 ? [null] : byeCandidates(order);
    const fields = new Map(byeOptions.map((bye) => [bye, bye === null ? order : order.filter((entry) => entry.id !== bye.id)]));
    const maxRematches = Math.floor(order.length / 2);
    let steps = 0;
    let cappedLevels = 0;
    for (let rematchLimit = 0; rematchLimit <= maxRematches; rematchLimit += 1) {
        let levelCapped = false;
        for (const bye of byeOptions) {
            const field = fields.get(bye);
            const attemptBudget = Math.min(MAX_ATTEMPT_STEPS, MAX_SEARCH_STEPS - steps);
            const attempt = searchAssignment(field, hasMet, rematchLimit, attemptBudget);
            steps += attempt.steps;
            if (attempt.best) {
                return {
                    assignment: attempt.best,
                    bye,
                    scoreDifferenceOptimal: attempt.exhaustedSpace && cappedLevels === 0,
                    budgetExhausted: cappedLevels > 0,
                    steps,
                };
            }
            // The attempt stopped on its cap rather than proving this level empty.
            if (!attempt.exhaustedSpace)
                levelCapped = true;
            if (steps >= MAX_SEARCH_STEPS)
                break;
        }
        if (levelCapped)
            cappedLevels += 1;
        if (cappedLevels >= MAX_CAPPED_LEVELS || steps >= MAX_SEARCH_STEPS)
            break;
    }
    // Every level that could be proven empty was, and the rest cost too much to
    // decide. Take the assignment with rematches unrestricted -- its first
    // descent always completes -- and flag that no minimality claim survives.
    const bye = byeOptions[0] ?? null;
    const field = fields.get(bye) ?? order;
    const unrestricted = searchAssignment(field, hasMet, maxRematches, Math.max(0, MAX_SEARCH_STEPS - steps));
    steps += unrestricted.steps;
    if (unrestricted.best) {
        return {
            assignment: unrestricted.best,
            bye,
            scoreDifferenceOptimal: false,
            budgetExhausted: true,
            steps,
        };
    }
    return { ...fallback(field, hasMet), bye, steps };
}
// Last resort when the budget runs out before any assignment is found: pair the
// field in order. Always complete and legal, never claimed to be optimal.
function fallback(field, hasMet) {
    const pairs = [];
    let rematches = 0;
    let scoreDifference = 0;
    for (let index = 0; index + 1 < field.length; index += 2) {
        const left = field[index];
        const right = field[index + 1];
        pairs.push([left, right]);
        if (hasMet(left, right))
            rematches += 1;
        scoreDifference += Math.abs(left.points - right.points);
    }
    return {
        assignment: { pairs, rematches, scoreDifference },
        scoreDifferenceOptimal: false,
        budgetExhausted: true,
    };
}
// Depth-first assignment of the field under a hard cap on rematches, minimising
// the total score difference. The first unpaired participant is tried against
// the nearest unpaired candidates first (fresh opponents before rematches), so
// the first complete assignment found is the nearest-neighbour one; the search
// then keeps going, pruning any branch that has already spent as much score
// difference as the best assignment so far, until the improvement budget runs
// out. Every attempt costs one step, so the search always terminates.
function searchAssignment(field, hasMet, rematchLimit, feasibilityBudget) {
    const paired = new Array(field.length).fill(false);
    const current = [];
    let best = null;
    let steps = 0;
    let outOfBudget = false;
    const spend = () => {
        const limit = best === null ? feasibilityBudget : feasibilityBudget + MAX_IMPROVEMENT_STEPS;
        if (steps >= limit) {
            outOfBudget = true;
            return false;
        }
        steps += 1;
        return true;
    };
    const visit = (rematches, scoreDifference) => {
        if (best !== null && scoreDifference >= best.scoreDifference)
            return;
        let leftIndex = 0;
        while (leftIndex < field.length && paired[leftIndex])
            leftIndex += 1;
        if (leftIndex >= field.length) {
            best = { pairs: [...current], rematches, scoreDifference };
            return;
        }
        const left = field[leftIndex];
        // Two passes instead of two candidate arrays: fresh opponents in the first,
        // rematches in the second. Nearest first inside each pass, so the first
        // complete assignment is the nearest-neighbour one. Allocating arrays here
        // dominated the cost -- this loop runs up to MAX_SEARCH_STEPS times.
        const rematchesAllowed = rematches < rematchLimit;
        for (let pass = 0; pass < 2; pass += 1) {
            if (pass === 1 && !rematchesAllowed)
                break;
            const wantRematch = pass === 1;
            for (let rightIndex = leftIndex + 1; rightIndex < field.length; rightIndex += 1) {
                if (paired[rightIndex])
                    continue;
                const right = field[rightIndex];
                const isRematch = hasMet(left, right);
                if (isRematch !== wantRematch)
                    continue;
                if (!spend())
                    return;
                paired[leftIndex] = true;
                paired[rightIndex] = true;
                current.push([left, right]);
                visit(rematches + (isRematch ? 1 : 0), scoreDifference + Math.abs(left.points - right.points));
                current.pop();
                paired[leftIndex] = false;
                paired[rightIndex] = false;
                if (outOfBudget)
                    return;
            }
        }
    };
    visit(0, 0);
    return { best, exhaustedSpace: !outOfBudget, steps };
}
