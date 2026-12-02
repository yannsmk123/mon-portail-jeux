import type { DecisionManagerState } from "#api/engine/decisions/DecisionManagerState";
import { type DecisionRequest, type DecisionResponse, type GameState, type Seat } from "@aegis/shared";
/** Capabilities the manager needs from the room transport (injected by GameEngine). */
export interface DecisionTransport {
    /** Deliver a DecisionRequest to the deciding seat (room unicasts it). */
    requestDecision(seat: Seat, req: DecisionRequest): void;
}
/** Options bounding decision lifetime. */
export interface DecisionManagerOptions {
    /** Live engine projection, captured before both synchronized payload and transport delivery. */
    pendingEffectCandidates?: (spec: DecisionSpec) => readonly string[];
    /**
     * Auto-resolve a stalled decision after this many ms with a safe default
     * (API-CONTRACT.md section 7). 0 / undefined disables the timer (tests resolve
     * synchronously). Defaults to {@link DEFAULT_DECISION_TIMEOUT_MS} in a server.
     */
    timeoutMs?: number;
}
/** Default turn timer for an open decision (server). */
export declare const DEFAULT_DECISION_TIMEOUT_MS = 60000;
/** What the engine passes to open a decision. */
export interface DecisionSpec {
    seat: Seat;
    kind: DecisionRequest["kind"];
    promptText: string;
    options?: DecisionRequest["options"];
    sourceCardId?: string;
    sourceInstanceId?: string;
    sourcePermanentId?: string;
}
export declare class DecisionManager {
    private readonly state;
    private readonly transport;
    private readonly options;
    private open;
    private seq;
    constructor(state: GameState, transport: DecisionTransport, options?: DecisionManagerOptions);
    getRuntimeState(): DecisionManagerState;
    appendContinuousRecomputeContext(key: unknown[]): void;
    restoreRuntimeState(state: unknown): void;
    private assertSnapshotBoundary;
    /** Is a decision currently awaiting a response? Mirrors `state.pendingDecision !== undefined`. */
    get hasPending(): boolean;
    /** The seat that must answer the open decision, if any. */
    get pendingSeat(): Seat | undefined;
    /**
     * Raise a decision to `spec.seat` and await its response. Resolves when the
     * matching `respondDecision` arrives (via {@link respond}) or, after the timeout,
     * with a safe default for the decision kind.
     */
    request(spec: DecisionSpec): Promise<DecisionResponse>;
    /**
     * Apply a respondDecision intent. Returns true when it matched the open decision
     * (correct seat, correct decisionId, response kind consistent with the request)
     * and was accepted; false otherwise so the engine can reject the intent without
     * touching state. Mirrors the source guard in the RPC handlers that ignores a
     * selection for the wrong player (documented behavior).
     */
    respond(seat: Seat, decisionId: string, response: DecisionResponse): boolean;
    /**
     * Abandon any open decision (match ended / seat left). Resolves the awaiting
     * promise with a safe default so the paused resolver unwinds instead of leaking.
     */
    cancel(): void;
    private resolveOpen;
}
//# sourceMappingURL=index.d.ts.map