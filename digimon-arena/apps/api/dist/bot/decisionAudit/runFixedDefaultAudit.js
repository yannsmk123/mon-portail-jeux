import { runBattleFuzz } from "#api/bot/battleFuzzer";
import { createAuditedLevelPolicy } from "#api/bot/decisionAudit/createAuditedLevelPolicy";
import { createFixedDefaultTally } from "#api/bot/decisionAudit/createFixedDefaultTally";
export async function runFixedDefaultAudit({ difficulties, styles, maximumExamples, ...fuzzOptions }) {
    const audit = { fixedDefaults: 0, nontrivialDecisions: 0, matchCount: 0, combinations: {} };
    for (const difficulty of difficulties) {
        for (const style of styles) {
            const tally = createFixedDefaultTally({ maximumExamples });
            const report = await runBattleFuzz({
                ...fuzzOptions,
                createSeatPolicy: ({ engine, seat, deck, seed }) => createAuditedLevelPolicy({ difficulty, style, engine, seat, deck, seed, onDecisionAnswer: tally.observe }),
            });
            const entry = { ...tally.report(), matchCount: report.matchCount, failureCount: report.failures.length };
            audit.combinations[`${difficulty}:${style}`] = entry;
            audit.fixedDefaults += entry.fixedDefaults;
            audit.nontrivialDecisions += entry.nontrivialDecisions;
            audit.matchCount += entry.matchCount;
        }
    }
    return audit;
}
