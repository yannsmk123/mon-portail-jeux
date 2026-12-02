import type { ReplayEngineSnapshot } from "#api/replays/inputs/ReplayEngineSnapshot";
import { GameState, type Intent, type IntentResult, type Seat, type SequencedServerEvent } from "@aegis/shared";
import type { DecisionRequest } from "@aegis/shared/protocol/events";
import { GameEngine } from "../../engine/GameEngine.js";
import type { ReplayDivergence, ReplayInput, ReplayRecord } from "./types.js";
import "../../cards/index.js";
export interface RunReplayOptions {
    snapshot?: ReplayEngineSnapshot;
    onDecision?: (request: DecisionRequest) => void;
    stopBeforeTurn?: number;
    /**
     * Stop before applying `inputs[untilInput]`, once the engine has gone idle, so the state can be
     * inspected as it stood when that input arrived.
     */
    untilInput?: number;
    /** Stop at the first divergence instead of playing on. */
    stopOnDivergence?: boolean;
    /**
     * Called as each batch that emitted closes, after its `stateVersion` bump, with the state and the
     * batch's events stamped as `AegisRoom.stamp()` stamps them: where the room captures its
     * `ReplayRecording` frame. Every batch here is a broadcast batch (see `runReplay`).
     */
    onBatch?: (state: GameState, events: SequencedServerEvent[]) => void;
    /** Called with the idle engine just before each input that is applied once idle. */
    beforeInput?: (input: ReplayInput, index: number, engine: GameEngine) => void;
}
export interface ReplayRun {
    getSnapshot(): ReplayEngineSnapshot;
    activate(hooks: import("#api/engine/gameEngine/types").GameEngineHooks): void;
    engineEvents: number;
    pendingRequest?: import("@aegis/shared").DecisionRequest;
    reachedTurn?: number;
    resumeBatchOffset: number;
    engine: GameEngine;
    state: GameState;
    /** How many inputs were applied. */
    applied: number;
    divergences: ReplayDivergence[];
    /**
     * Apply one more intent after the record's inputs, through the same batch bookkeeping (and
     * `onBatch`), and wait for the engine to go idle again.
     */
    applyIntent(seat: Seat, intent: Intent): Promise<IntentResult>;
}
/**
 * Rebuild a recorded match on a fresh engine and feed it the recorded inputs.
 *
 * The engine is constructed with the same rule-affecting hooks as `AegisRoom` (seed, imposed first
 * seat) and the state carries the room's deck format. An input recorded without a site is applied
 * once the engine is idle, because that is when the room receives one: a message or a timer can
 * only run once every pending promise continuation has settled. An input recorded at a site (the
 * room issued it synchronously from inside its handling of the engine, see `ReplaySite`) is applied
 * at the same site, at the moment the engine has emitted the recorded number of events.
 *
 * The room's batch bookkeeping is reproduced (one batch per input, an implicit batch for events
 * emitted after an input returned, `stateVersion` bumped when a batch that emitted closes), so the
 * replayed `stateVersion` and event count are compared with the recorded ones at every input.
 *
 * Each engine event is stamped as `AegisRoom.stamp()` does (`seq`, `batch`, the `stateVersion` it
 * was emitted at) and handed to `onBatch` with its batch. The room keeps events out of its replay
 * recording only in a `recipient` batch, one opened for a single client; it opens those only to
 * send that client a room-made event (a refusal, a reopened prompt), never around an engine call,
 * so every engine event lands in a broadcast batch and there is nothing here to exclude.
 */
export declare function runReplay(record: ReplayRecord, options?: RunReplayOptions): Promise<ReplayRun>;
//# sourceMappingURL=run.d.ts.map