import { mainActionReady } from "#api/bot/training/actions";
import { runBotMatch } from "./matchHarness.js";
import { analyzePresentationEvents } from "./presentationOracle.js";
export function createMatchups(decks, orderedSeats = true) {
    const matchups = [];
    for (let left = 0; left < decks.length; left += 1) {
        const firstRight = orderedSeats ? 0 : left;
        for (let right = firstRight; right < decks.length; right += 1)
            matchups.push([decks[left], decks[right]]);
    }
    return matchups;
}
function buildSeat(deck, seed, createSeatPolicy) {
    if (createSeatPolicy === undefined) {
        return { profile: "balanced", label: deck.id, deck: deck.deck };
    }
    return {
        label: deck.id,
        deck: deck.deck,
        canChooseMainAction: (engine) => mainActionReady(engine),
        policyFactory: (engine, seat) => createSeatPolicy({ engine, seat, deck: deck.deck, seed: seed + seat * 7_919 }),
    };
}
function publicEvents(result) {
    if (!result.events)
        throw new Error("Battle fuzzer requires runBotMatch({ captureEvents: true }) event capture");
    return result.events;
}
/** Run a reproducible deck matrix and return only compact failure receipts. */
export async function runBattleFuzz(options) {
    if (options.decks.length === 0)
        throw new Error("Battle fuzzer needs at least one deck");
    const seedsPerMatchup = options.seedsPerMatchup ?? 1;
    if (!Number.isInteger(seedsPerMatchup) || seedsPerMatchup < 1)
        throw new Error("seedsPerMatchup must be positive");
    if (options.maximumMatchups !== undefined &&
        (!Number.isInteger(options.maximumMatchups) || options.maximumMatchups < 1)) {
        throw new Error("maximumMatchups must be positive");
    }
    const baseSeed = options.baseSeed ?? 20_260_914;
    if (!Number.isSafeInteger(baseSeed) || baseSeed < 0)
        throw new Error("baseSeed must be a non-negative safe integer");
    const allMatchups = createMatchups(options.decks, options.orderedSeats ?? true);
    const matchups = allMatchups.slice(0, options.maximumMatchups ?? allMatchups.length);
    const runMatch = options.runMatch ?? runBotMatch;
    const failures = [];
    const risks = [];
    let eventCount = 0;
    for (let matchupIndex = 0; matchupIndex < matchups.length; matchupIndex += 1) {
        const [left, right] = matchups[matchupIndex];
        for (let seedIndex = 0; seedIndex < seedsPerMatchup; seedIndex += 1) {
            const seed = baseSeed + matchupIndex * 104_729 + seedIndex * 7_919;
            if (!Number.isSafeInteger(seed))
                throw new Error("Generated seed exceeds the safe integer range");
            const result = await runMatch({
                seed,
                seats: [buildSeat(left, seed, options.createSeatPolicy), buildSeat(right, seed, options.createSeatPolicy)],
                turnLimit: options.turnLimit,
                captureEvents: true,
                verifyProjections: true,
            });
            const events = publicEvents(result);
            eventCount += events.length;
            const presentation = analyzePresentationEvents(events, { maximumBurst: options.maximumPresentationBurst });
            if (presentation.risks.length > 0) {
                risks.push({ decks: [left.id, right.id], seed, presentationRisks: presentation.risks });
            }
            const failed = result.errors.length > 0 ||
                result.rejections.length > 0 ||
                result.reason === "stalled" ||
                presentation.anomalies.length > 0;
            if (failed) {
                failures.push({
                    decks: [left.id, right.id],
                    seed,
                    events,
                    engineErrors: result.errors,
                    rejections: result.rejections,
                    presentationAnomalies: presentation.anomalies,
                    reason: result.reason,
                    turnCount: result.turnCount,
                });
            }
        }
    }
    return {
        deckCount: options.decks.length,
        matchupCount: matchups.length,
        matchCount: matchups.length * seedsPerMatchup,
        eventCount,
        failures,
        risks,
    };
}
