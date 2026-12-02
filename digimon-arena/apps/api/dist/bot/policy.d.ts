import type { DecisionAnswerObservation } from "#api/bot/decisions/DecisionAnswerObservation";
import type { DecisionRequest, ServerEvent } from "@aegis/shared/protocol/events";
import type { Intent } from "@aegis/shared/protocol/intents";
import { type BotProfile } from "#api/bot/profiles";
import { type BotView } from "#api/bot/view";
import type { LiveSearchFallbackCounts } from "#api/bot/search/LiveSearchFallback";
/**
 * The decision surface `BotPlayer` drives.
 *
 * `BotPlayer` owns the asynchronous plumbing — think delay, main-phase loop, routing
 * engine callbacks — and owns none of the judgement. Everything that decides WHAT to do
 * lives behind this interface, which is why the baseline heuristic policy can still be
 * instantiated unchanged for the benchmark to play against.
 */
export interface BotPolicy<Result extends Intent | Promise<Intent> = Intent> {
    readonly name: string;
    getSeenOpponentCards?(): {
        main: readonly string[];
        eggs: readonly string[];
    };
    searchFallbacks?(): Readonly<LiveSearchFallbackCounts>;
    searchErrors?(): Readonly<Record<string, number>>;
    /** Broadcast events only; private decisions enter through answerDecision. */
    observeEvent?(event: ServerEvent): void;
    /** Called at the start of each of the bot's own turns so per-turn state can reset. */
    onTurnStart(): void;
    chooseBreedingAction(view: BotView, signal?: AbortSignal): Result;
    /** The single best action right now, or `endPhase` when passing beats everything. */
    chooseMainAction(view: BotView, signal?: AbortSignal): Result;
    chooseBlockResponse(view: BotView, context: BlockContext, signal?: AbortSignal): Result;
    chooseCounterResponse(view: BotView, context: CounterContext, signal?: AbortSignal): Result;
    chooseAllianceResponse(view: BotView, context: AllianceContext, signal?: AbortSignal): Result;
    chooseEvadeResponse(view: BotView, permanentId: string, signal?: AbortSignal): Result;
    chooseBarrierResponse(view: BotView, permanentId: string, signal?: AbortSignal): Result;
    answerDecision(view: BotView | undefined, request: DecisionRequest, signal?: AbortSignal): Result;
    /** The engine refused this intent; do not offer it again this turn. */
    noteRejected(intent: Intent): void;
    /** An asynchronous engine failure; its event may not identify the responsible seat. */
    onEngineRejection?(event: Extract<ServerEvent, {
        kind: "actionRejected";
    }>): void;
}
export interface BlockContext {
    attackerPermanentId: string;
    eligibleBlockerIds: readonly string[];
    mustBlock: boolean;
    /** False when the declared attack targets one of our Digimon rather than us. */
    targetsPlayer: boolean;
    /** Current public attack target, including any pre-block redirection. */
    targetPermanentId?: string;
}
export type CounterContext = Extract<ServerEvent, {
    kind: "counterWindowOpened";
}>;
export type AllianceContext = Extract<ServerEvent, {
    kind: "alliancePrompt";
}>;
export interface EvaluationPolicyOptions {
    profile?: BotProfile;
    seed?: number;
    temperature?: number;
    topK?: number;
    preferBeneficialSelections?: boolean;
    preferFreeOptionSelections?: boolean;
    onDecisionAnswer?: (observation: DecisionAnswerObservation) => void;
}
/**
 * The evaluation-driven policy: enumerate every legal action, score each one with the
 * shared evaluation function under this profile's weights, play the best.
 *
 * Personality lives entirely in `profile.weights`. There is deliberately no branch on
 * profile name anywhere in this file.
 */
export declare function createEvaluationPolicy(options?: EvaluationPolicyOptions): BotPolicy;
export declare function answerDecisionWith(view: BotView | undefined, request: DecisionRequest, profile: BotProfile, preferBeneficialSelections?: boolean, preferFreeOptionSelections?: boolean): Intent;
//# sourceMappingURL=policy.d.ts.map