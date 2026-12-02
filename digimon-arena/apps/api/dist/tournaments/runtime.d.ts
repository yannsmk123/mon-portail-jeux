import { ArbitrationService } from "./arbitration/index.js";
import { BotMatchDriver, type BotMatchDriverOptions, BotSeatingStore } from "./bots/index.js";
import { EliminationStore } from "./elimination/index.js";
import { ParticipantStore } from "./participants/index.js";
import { DeadlineScheduler } from "./scheduler/index.js";
import { SeriesStore } from "./series/index.js";
import { SwissProgram } from "./swiss/index.js";
import { TopCutProgram } from "./topcut/index.js";
export declare const participantStore: ParticipantStore;
export declare const seriesStore: SeriesStore;
export declare const swissProgram: SwissProgram;
export declare const deadlineScheduler: DeadlineScheduler;
export declare const eliminationStore: EliminationStore;
export declare const botSeatingStore: BotSeatingStore;
export declare const topCutProgram: TopCutProgram;
export declare const arbitrationService: ArbitrationService;
/**
 * The driver for bot seats, built on demand.
 *
 * Lazy because its gateway reaches into the live room registry, and `AegisRoom` imports this module
 * for `seriesStore`. Deferring the import to first use breaks that cycle without either module
 * having to know about the other at load time.
 */
export declare function botMatchDriver(options?: BotMatchDriverOptions): Promise<BotMatchDriver>;
/**
 * The reconciliation pass that actually gets bots into rooms. Composed into the deadline worker's
 * sweep, alongside the Swiss round-close sweep: without it a bot is seated in a bracket and then
 * waits for somebody to notice, which is nobody.
 */
export declare const driveBotMatches: (now: number) => Promise<number>;
//# sourceMappingURL=runtime.d.ts.map