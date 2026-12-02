import type { TurnStateMachineSnapshot } from "#api/engine/turns/TurnStateMachineSnapshot";
import { EffectTiming, type GameState, type Seat, type ServerEvent } from "@aegis/shared";
import { MemoryGauge } from "./MemoryGauge.js";
/**
 * Outcome of the breeding-phase decision window. Mirrors the two mutually-exclusive
 * actions the documented rules offers in BreedingPhase: hatch a DigiEgg into the raising area, or
 * move the raised Digimon to the battle area. `none` covers "skip / nothing to do".
 */
export type BreedingChoice = "hatch" | "move" | "none";
/**
 * Why the main phase ended, so turn-end processing can apply the right memory rule.
 *
 * - `crossed`: the gauge already crossed to the opponent during play (a paid action
 *   pushed it over); the turn ends with the gauge as-is.
 * - `passed`: the turn player voluntarily ended their turn while still holding memory
 *   (source `Passed`); the incoming turn player is granted +3 (PASS_TURN_MEMORY).
 */
export type MainPhaseEnd = "crossed" | "passed";
export interface TurnFlowHooks {
    beforeTurn?: (turn: number) => Promise<void> | void;
    /** Run the effect stack for a timing window (effect-stack-resolution subsystem). */
    fireTiming(timing: EffectTiming): Promise<void>;
    /**
     * Draw `count` cards for `seat` (effect-primitives subsystem). Resolves to the
     * number actually drawn; fewer than requested means the deck ran out.
     */
    draw(seat: Seat, count: number): Promise<number>;
    /** Number of cards left in a seat's deck, for the deck-out loss check. */
    deckCount(seat: Seat): number;
    /**
     * Unsuspend the turn player's permanents at the start of the Active phase, announce
     * the affected permanent ids before resolving their reactions, and return those ids.
     * The documented rules unsuspends battle-area
     * permanents the turn player controls (plus any with Reboot) and all raising-area
     * permanents (digivolve subsystem owns Reboot/CanUnsuspend nuances).
     */
    unsuspendForActivePhase(seat: Seat): Promise<string[]>;
    /**
     * Drive the interactive breeding phase: open an input window in which the turn
     * player may perform exactly ONE breeding action (hatch a Digi-Egg, move a Digimon
     * to the battle area) or skip (§6-4-1). The action handlers live in
     * engine/actions/breeding; this hook owns the per-phase window and resolves once an
     * action has been taken or the player skipped. When no action is possible the engine
     * resolves immediately without a client round-trip (§6-4-1-3 "do nothing").
     */
    runBreedingPhase(seat: Seat): Promise<void>;
    /**
     * Drive the interactive main phase: accept the turn player's verbs (play,
     * digivolve, attack, activate, ...) until the turn ends — either because the gauge
     * crossed to the opponent or the player passed. The action handlers themselves live
     * in engine/actions; this hook owns the per-phase input loop and reports how it ended.
     */
    runMainPhase(seat: Seat): Promise<MainPhaseEnd>;
    resumeMainPhase?(seat: Seat): Promise<MainPhaseEnd>;
    isMainPhaseOpen?(): boolean;
    /** Re-check crossed memory and legal actions after start-of-main effects settle. */
    finalizeMainPhaseEntry?(): void;
    /** Has the match already ended (win check / surrender / deck-out)? Stops the loop. */
    isGameOver(): boolean;
    /** End the match because `loserSeat` must draw from an empty deck (deck-out). */
    declareDeckOutLoss(loserSeat: Seat): void;
    /** Clear duration-scoped effects/modifiers that expire at the given boundary. */
    clearDurations(boundary: DurationBoundary): Promise<void>;
}
/**
 * Boundaries at which the documented rules resets its `Until*Effects` lists. The turn machine only
 * signals the boundary; the static/duration-effect subsystem decides what to drop
 * (source TurnStateMachine.EndPhase / ActivePhase reset blocks).
 */
export type DurationBoundary = "ownerTurnStart" | "ownerActivePhaseEnd" | "ownerTurnEnd" | "opponentTurnEnd" | "eachTurnEnd";
/**
 * Four phases Active -> Draw -> Breeding -> Main, followed by turn-end processing
 * (subsystem: turn-phase-state-machine; source: documented behavior,
 * documented behavior).
 *
 * Ports the source `GameStateMachine` coroutine loop to an async driver:
 *   - `SwitchTurnPlayer()` then ActivePhase, DrawPhase, BreedingPhase, MainPhase,
 *     EndPhase, repeating until the game ends.
 *   - The first player skips their first Draw (source `if (TurnCount != 1)`), tracked
 *     via `GameState.isFirstPlayersFirstTurn`.
 *   - Active-phase unsuspend (source ActivePhase unsuspend block).
 *   - Per-phase timing windows fire through the effect stack: OnStartTurn (Active),
 *     OnStartMainPhase / OnEndMainPhase (Main), OnEndTurn (End).
 *   - The turn ends when the memory gauge crosses to the opponent; a voluntary pass
 *     grants the incoming turn player +3 (MemoryGauge.PASS_TURN_MEMORY).
 *
 * All UI, animation, network transport RPCs, and AI auto-play from the source are stripped; the
 * server is authoritative and clients only supply decisions through the hooks.
 */
export declare class TurnStateMachine {
    private readonly state;
    private readonly hooks;
    private readonly emit;
    private readonly memory;
    private running;
    private turnActive;
    private frame;
    private mainInputReady;
    constructor(state: GameState, hooks?: TurnFlowHooks, memory?: MemoryGauge, emit?: (event: ServerEvent) => void);
    appendContinuousRecomputeContext(key: unknown[]): void;
    /**
     * Run the whole game loop until the match ends. The first turn player must already
     * be set on `state.turnSeat` by setup (deck-and-setup subsystem) before this is
     * called; unlike the documented rules it is NOT switched before the first turn.
     *
     * The documented rules switched the turn player at the very top of every loop iteration, including
     * the first, because it initialised `TurnPlayer` to the eventual first player's
     * opponent. Aegis sets `turnSeat` to the actual first player at setup, so the first
     * iteration runs as-is and the switch happens only between turns.
     */
    run(): Promise<void>;
    /** One full turn: four phases followed by turn-end processing. Visible for testing. */
    runTurn(): Promise<void>;
    private runTurnBody;
    getRuntimeState(): TurnStateMachineSnapshot;
    resume(snapshot: TurnStateMachineSnapshot): Promise<void>;
    private canResume;
    private continueTurn;
    private resumeMainInput;
    private activePhase;
    private completeActivePhase;
    private drawPhase;
    private breedingPhase;
    private mainPhase;
    private endTurnWindow;
    private closeTurn;
    /**
     * Hand the turn to the opponent (source GameContext.SwitchTurnPlayer). Memory is
     * stored turn-relative, so flipping the active seat negates the gauge to keep it in
     * the new turn player's frame.
     */
    private passTurn;
    private setPhase;
}
//# sourceMappingURL=TurnStateMachine.d.ts.map