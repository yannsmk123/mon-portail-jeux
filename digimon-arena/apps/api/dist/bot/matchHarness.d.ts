import { Phase, type Intent, type Seat, type ServerEvent } from "@aegis/shared";
import type { LiveSearchFallbackCounts } from "#api/bot/search/LiveSearchFallback";
import { GameEngine } from "../engine/GameEngine.js";
import type { ScenarioFixture } from "../engine/scenario/types.js";
import { type Decklist } from "../engine/testDecks.js";
import { type BotPolicy } from "./policy.js";
import { type BotProfile, type BotProfileName } from "./profiles.js";
import { type MatchReplayCursor } from "#api/bot/createMatchReplayRecorder";
import type { ReplayDeckRules, ReplayRecord } from "#api/replays/inputs/types";
import "../cards/index.js";
/**
 * Headless bot-vs-bot match runner.
 *
 * It wires a real `GameEngine` to two `BotPlayer` seats through exactly the callbacks
 * `AegisRoom` uses (`requestDecision`, `emit`, `onActionSettled`), so what the benchmark
 * measures is the shipping code path and not a simplified stand-in. The only substitution
 * is the think delay: seats are given a microtask yield instead of a timer, which removes
 * ~2s per action without changing a single decision.
 */
export interface SeatConfig {
    profile?: BotProfileName | BotProfile;
    policy?: BotPolicy<Intent | Promise<Intent>>;
    policyTimeoutMs?: number;
    /** Server-side adapter construction; only its explicit observation crosses the policy bridge. */
    policyFactory?: (engine: GameEngine, seat: Seat, replay: MatchReplayCursor | undefined) => BotPolicy<Intent | Promise<Intent>>;
    canChooseMainAction?: (engine: GameEngine) => boolean;
    maxMainPhaseActions?: number;
    deck?: Decklist;
    label?: string;
}
export interface MatchOptions {
    omitHandAffordances?: boolean;
    headless?: boolean;
    seed: number;
    firstSeat?: Seat;
    /** External experiment cancellation, e.g. an explicit model-decision budget. */
    signal?: AbortSignal;
    seats: readonly [SeatConfig, SeatConfig];
    /** Abort a match that has not ended by this turn, scoring it as a draw. */
    turnLimit?: number;
    /** Keep the public event stream for deterministic presentation analysis. */
    captureEvents?: boolean;
    captureEventFilter?: (event: ServerEvent) => boolean;
    measureDecisionLatencies?: boolean;
    /** Decode both client projections after each action and check hidden zones. */
    verifyProjections?: boolean;
    recordReplay?: boolean;
    /** Deck-legality options passed to `seatPlayer` for both seats. */
    deckRules?: ReplayDeckRules;
    fixture?: ScenarioFixture;
}
export interface SeatStats {
    label: string;
    attacksDeclared: number;
    securityAttacksDeclared: number;
    securityCardsTaken: number;
    digimonPlayed: number;
    digivolutions: number;
    turnsTaken: number;
    /** Main-phase policy latency (ms), including asynchronous completion; excludes fallback work. */
    decisionLatenciesMs: number[];
    inferenceFallbacks: {
        timeout: number;
        error: number;
    };
    searchFallbacks?: LiveSearchFallbackCounts;
    searchErrors?: Record<string, number>;
}
export interface MatchResult {
    seed: number;
    winnerSeat: Seat | undefined;
    reason: string;
    turnCount: number;
    timedOut: boolean;
    rejections: {
        seat: Seat;
        intent: string;
        reason: string;
        details?: Intent;
        cardId?: string;
        hostCardId?: string;
        phase?: Phase;
        turnCount?: number;
    }[];
    errors: string[];
    projectionChecks?: number;
    seats: [SeatStats, SeatStats];
    /** Present only when `captureEvents` was requested; avoids retaining large traces in benchmarks. */
    events?: ServerEvent[];
    replay?: ReplayRecord;
}
/** Run one complete match between two bot seats and report what happened. */
export declare function runBotMatch(options: MatchOptions): Promise<MatchResult>;
export interface SeriesOptions {
    games: number;
    baseSeed?: number;
    seats: readonly [SeatConfig, SeatConfig];
    turnLimit?: number;
    /** Swap which seat plays first half-way through so seat advantage cancels out. */
    alternateSeats?: boolean;
}
export interface SeriesResult {
    games: number;
    /** Wins credited to the configuration listed first in `seats`, regardless of seat. */
    winsA: number;
    winsB: number;
    draws: number;
    /** Wins / decisive games for configuration A. */
    winRateA: number;
    averageTurns: number;
    totalRejections: number;
    /** Rejections attributed to each configuration, so a baseline's noise stays its own. */
    rejectionsA: number;
    rejectionsB: number;
    rejectionReasons: Record<string, number>;
    errors: string[];
    statsA: AggregateStats;
    statsB: AggregateStats;
}
export interface AggregateStats {
    label: string;
    attacksPerTurn: number;
    securityAttacksPerTurn: number;
    securityTakenPerGame: number;
    digimonPlayedPerGame: number;
    digivolutionsPerGame: number;
    medianDecisionMs: number;
    p95DecisionMs: number;
    maxDecisionMs: number;
}
/** Play `games` matches between two configurations and aggregate the outcome. */
export declare function runBotSeries(options: SeriesOptions): Promise<SeriesResult>;
//# sourceMappingURL=matchHarness.d.ts.map