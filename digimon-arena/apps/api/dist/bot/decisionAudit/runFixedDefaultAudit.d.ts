import type { BotDifficulty } from "@aegis/shared/bot/BotDifficulty";
import type { BotStyle } from "@aegis/shared/bot/BotStyle";
import { type BattleFuzzOptions } from "#api/bot/battleFuzzer";
import type { FixedDefaultTally } from "#api/bot/decisionAudit/FixedDefaultTally";
type Params = Omit<BattleFuzzOptions, "createSeatPolicy" | "runMatch"> & {
    difficulties: readonly BotDifficulty[];
    styles: readonly BotStyle[];
    maximumExamples?: number;
};
export type FixedDefaultAuditEntry = FixedDefaultTally & {
    matchCount: number;
    failureCount: number;
};
export type FixedDefaultAudit = {
    fixedDefaults: number;
    nontrivialDecisions: number;
    matchCount: number;
    combinations: Record<string, FixedDefaultAuditEntry>;
};
export declare function runFixedDefaultAudit({ difficulties, styles, maximumExamples, ...fuzzOptions }: Params): Promise<FixedDefaultAudit>;
export {};
//# sourceMappingURL=runFixedDefaultAudit.d.ts.map