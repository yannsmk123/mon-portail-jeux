import type { Intent, Seat, ServerEvent } from "@aegis/shared";
import type { GameEngine } from "#api/engine/GameEngine";
import type { BotPolicy } from "#api/bot/policy";
import type { Decklist } from "../engine/testDecks.js";
import { runBotMatch, type MatchResult } from "./matchHarness.js";
import { type PresentationAnomaly } from "./presentationOracle.js";
import type { PresentationRisk } from "./presentationOracle.js";
export interface FuzzDeck {
    id: string;
    deck: Decklist;
}
export type FuzzSeatPolicyFactory = (input: {
    engine: GameEngine;
    seat: Seat;
    deck: Decklist;
    seed: number;
}) => BotPolicy<Intent | Promise<Intent>>;
export interface BattleFuzzOptions {
    decks: readonly FuzzDeck[];
    baseSeed?: number;
    seedsPerMatchup?: number;
    /** Test A-vs-B and B-vs-A separately. */
    orderedSeats?: boolean;
    /** Useful for a quick local/CI sample. Omit for the complete matrix. */
    maximumMatchups?: number;
    turnLimit?: number;
    maximumPresentationBurst?: number;
    runMatch?: typeof runBotMatch;
    createSeatPolicy?: FuzzSeatPolicyFactory;
}
export interface BattleFuzzFailure {
    decks: readonly [string, string];
    seed: number;
    /** Public server events in resolution order, retained only for failed matches. */
    events: readonly ServerEvent[];
    engineErrors: string[];
    rejections: MatchResult["rejections"];
    presentationAnomalies: PresentationAnomaly[];
    reason: string;
    turnCount: number;
}
export interface BattleFuzzRisk {
    decks: readonly [string, string];
    seed: number;
    presentationRisks: PresentationRisk[];
}
export interface BattleFuzzReport {
    deckCount: number;
    matchupCount: number;
    matchCount: number;
    eventCount: number;
    failures: BattleFuzzFailure[];
    risks: BattleFuzzRisk[];
}
export declare function createMatchups(decks: readonly FuzzDeck[], orderedSeats?: boolean): readonly [FuzzDeck, FuzzDeck][];
/** Run a reproducible deck matrix and return only compact failure receipts. */
export declare function runBattleFuzz(options: BattleFuzzOptions): Promise<BattleFuzzReport>;
//# sourceMappingURL=battleFuzzer.d.ts.map