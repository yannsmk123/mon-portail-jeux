import type { GameEngine } from "#api/engine/GameEngine";
import type { BotThinkRange } from "#api/bot/BotThinkRange";
import type { BotDifficulty } from "@aegis/shared/bot/BotDifficulty";
import { type DecisionRequest, type GameState, type Intent, type IntentResult, type PresentationReport, type Seat, type ServerEvent } from "@aegis/shared";
import { type BotPolicy } from "./policy.js";
import { type BotProfile, type BotProfileName } from "./profiles.js";
import type { LiveSearchFallbackCounts } from "#api/bot/search/LiveSearchFallback";
export declare const DEFAULT_MIN_ACTION_DELAY_MS = 2000;
export declare const DEFAULT_MAX_ACTION_DELAY_MS = 2800;
export declare const COMBAT_REFLEX_MIN_MS = 300;
export declare const COMBAT_REFLEX_MAX_MS = 650;
export declare const PRESENTED_ACTION_BEAT_MIN_MS = 700;
export declare const PRESENTED_ACTION_BEAT_MAX_MS = 1100;
export declare const PRESENTATION_START_GRACE_MS = 1000;
export declare const PRESENTATION_WAIT_CEILING_MS = 12000;
export interface BotOptions {
    rebindEngine?: (engine: GameEngine) => BotOptions | undefined;
    difficulty?: BotDifficulty;
    minThinkMs?: number;
    maxThinkMs?: number;
    /** Personality. Weights only — every profile runs the same evaluation. */
    profile?: BotProfileName | BotProfile;
    /** Seeded so an identical engine seed plus this seed replays identically. */
    seed?: number;
    /** Supply a different policy (the benchmark uses this to seat the baseline policy). */
    policy?: BotPolicy<Intent | Promise<Intent>>;
    /** Maximum time for an asynchronous policy answer, before using the heuristic. */
    policyTimeoutMs?: number;
    /** Replaces the think delay. The headless benchmark passes a microtask yield. */
    thinkDelay?: (range: BotThinkRange) => Promise<void>;
    getLegalCandidateCount?: () => number;
    /** Headless training waits for engine continuations before requesting a move. */
    canChooseMainAction?: () => boolean;
    /** Training can use Infinity and enforce an explicit episode truncation externally. */
    maxMainPhaseActions?: number;
    /**
     * The opposing client paces a chain of triggered effects itself, one effect at a time, at
     * the viewer's Effect speed. The bot then answers what a chain asks (the next effect to
     * resolve, a choice inside one) on its reflex clock: the think time would only put dead
     * air between effects the client already spaces out.
     */
    clientPacesChains?: boolean;
}
/**
 * Bot seat driver: owns the asynchronous plumbing, owns none of the judgement.
 *
 * It runs in-process, calling `applyIntent` through the supplied callback — no network
 * hop, and it shares the engine's state reference with the room that hosts it. Every
 * "what should I do" question is delegated to a {@link BotPolicy}; this class only
 * decides WHEN to ask (phase transitions, decision requests, combat windows) and paces
 * the answers so play feels human: a think delay for its own actions, a reflex for the
 * combat windows the opponent is waiting on.
 *
 * The engine's combat windows (block / counter / alliance / evade / barrier) block on a
 * promise until the seat responds, so all five are answered here — a seat that answers
 * only the block window deadlocks the match the first time a Digimon with ＜Evade＞ loses
 * a battle.
 */
export declare class BotPlayer {
    private readonly seat;
    private readonly state;
    private readonly sendIntent;
    private readonly options;
    private disposed;
    private inspectionPaused;
    private readonly inspectionWaiters;
    private readonly cancelPolicyDecisions;
    private runningMainPhase;
    private resumeMainPhaseWhenIdle;
    private lastTurnStarted;
    private breedingActionTurn;
    /** The attack currently in its block window, so the block appraisal knows the target. */
    private pendingAttackTargetsPlayer;
    private pendingAttackTargetPermanentId;
    private readonly minThinkMs;
    private readonly maxThinkMs;
    private readonly policy;
    private readonly fallbackPolicy;
    private readonly policyTimeoutMs;
    private readonly fallbackCounts;
    private readonly policyDecisionLatenciesMs;
    private pendingPolicyDecisions;
    private eventRevision;
    /** Narration the opposing client still owes the last attack, in milliseconds. */
    private narrationUntil;
    /** Zero until the opposing client sends its first presentation report. */
    private lastPresentationReportAt;
    private opponentPresenting;
    /** The last action or event the opposing client has yet to present. */
    private lastChangeAt;
    /**
     * A security check is open: the card is face up and the engine is holding the attack on
     * whatever it raises next. Opened by `securityRevealed`, closed by `securityChecked` —
     * the protocol promises exactly one of each, in that order.
     */
    private resolvingSecurityCheck;
    private readonly usesRealTimePacing;
    private readonly clientPacesChains;
    private readonly pause;
    private readonly canChooseMainAction;
    private readonly maxMainPhaseActions;
    constructor(seat: Seat, state: GameState, sendIntent: (intent: Intent) => IntentResult | void, options?: BotOptions);
    /** Stop this seat and settle bounded inference waits without issuing a fallback. */
    restartAfterRollback(engine: GameEngine): BotPlayer;
    /** A seated opponent is reading a card. Stop before submitting the next action. */
    setInspectionPaused(paused: boolean): void;
    private releaseInspectionWaiters;
    private waitForInspectionClose;
    resumeAfterRollback(): void;
    dispose(): void;
    /** Which policy this seat is running — surfaced for benchmark reporting. */
    get policyName(): string;
    /** Counts fallback selections separately from successful inference and discarded stale requests. */
    get inferenceFallbacks(): Readonly<{
        timeout: number;
        error: number;
    }>;
    get searchFallbacks(): Readonly<LiveSearchFallbackCounts> | undefined;
    get searchErrors(): Readonly<Record<string, number>> | undefined;
    get policyDecisionLatencySummary(): {
        decisions: number;
        p50Ms: number | null;
        p95Ms: number | null;
        maxMs: number | null;
    };
    /** Minimal scheduler state for headless stall diagnostics. */
    get diagnosticState(): {
        runningMainPhase: boolean;
        resumeMainPhaseWhenIdle: boolean;
        pendingPolicyDecisions: number;
    };
    onDecisionRequested(request: DecisionRequest): void;
    private answerDecision;
    /**
     * An activated ＜Blitz＞ attacks inside the effect that processed it, and that effect can
     * resolve inside or outside Main. Declare its attack directly: the ordinary Main
     * readiness gate waits for that effect to finish and cannot drive this declaration.
     */
    private declareBlitzAttack;
    /** Resume only after the engine's asynchronous combat continuation has settled. */
    onActionSettled(intentType: Intent["type"]): void;
    /** A presentation step the opposing human client queued, started or finished. */
    onOpponentPresentation(report: Pick<PresentationReport, "phase" | "pendingCount" | "mode">): void;
    onEvent(event: ServerEvent): void;
    /** True when the named permanent is one this seat controls. */
    private controls;
    /**
     * Answer a combat window. Every one of these blocks the engine on an unresolved promise
     * until this seat responds, so a path that returns without sending anything wedges the
     * match — which is why an unreadable view falls back to the passive answer rather than
     * staying silent. Answered on a reflex rather than a think time: the attack is frozen
     * on the attacker's screen until it lands.
     */
    private respondWithView;
    /** Synchronous policies keep their fail-fast behavior; remote failures have a bounded fallback. */
    private resolvePolicyIntent;
    private view;
    /** Send an intent and tell the policy when the engine refused it. */
    private act;
    private onOwnPhase;
    private startMainPhaseLoop;
    private runBreedingPhase;
    private runMainPhaseLoop;
    private waitWhileBlocked;
    private isMyMainPhase;
    /** The answer to a combat window, which the engine and the attacker are both waiting on. */
    /** A question a resolving chain asks, when the client is the one pacing that chain. */
    private answersInChain;
    private reflex;
    private deferForNarration;
    /**
     * The beat before the next main-phase action. Ordinarily the think time, but an attack
     * that spent security leaves the opposing client narrating the check for longer than
     * that, so the wait is stretched to cover it: the next card is played once the clash
     * has handed the board back, never on top of it.
     */
    private nextActionDelay;
    /**
     * The beat before a breeding or main-phase action of this seat's own. Decision answers keep
     * the estimate: a client can hold a dock open until that very answer arrives.
     */
    private getActionDelayRange;
    private nextOwnActionDelay;
    /** False when the opposing client does not report, so the estimates above still apply. */
    private waitForOpponentPresentation;
    private presentationSettled;
}
//# sourceMappingURL=BotPlayer.d.ts.map