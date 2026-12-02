/** Hard bounds of the shared gauge (API-CONTRACT GameState.memory is int8, clamped [-10, 10]). */
export const MEMORY_MIN = -10;
export const MEMORY_MAX = 10;
/**
 * Memory granted to the player who is about to take the turn when the previous
 * player passes without the gauge having already crossed (source EndTurnProcess sets
 * Memory to +/-3 for the new turn player). Stored turn-relative, so it is always +3
 * in favour of the incoming turn player.
 */
export const PASS_TURN_MEMORY = 3;
/**
 * Default minimum memory the non-turn player must reach for the turn to end
 * (source the engine.TurnEndMinMemory base value is 1). Effects can raise this;
 * that override path is the memory-gauge subsystem's responsibility.
 */
export const DEFAULT_TURN_END_MIN_MEMORY = 1;
export class MemoryGauge {
    constructor(state, emit = () => { }, memoryGainPolicy = () => true) {
        this.state = state;
        this.emit = emit;
        this.memoryGainPolicy = memoryGainPolicy;
        this.turnEndMinMemoryOverrides = new Map();
    }
    snapshot() {
        if (this.turnEndMinMemoryStaging !== undefined) {
            throw new Error("Cannot snapshot a staged memory threshold tier");
        }
        const snapshot = {
            version: 1,
            turnEndMinMemoryOverrides: Array.from(this.turnEndMinMemoryOverrides),
        };
        readThresholds(snapshot);
        return snapshot;
    }
    restore(snapshot) {
        if (this.turnEndMinMemoryStaging !== undefined) {
            throw new Error("Cannot restore a staged memory threshold tier");
        }
        const thresholds = readThresholds(snapshot);
        this.turnEndMinMemoryOverrides.clear();
        for (const [seat, minimum] of thresholds) {
            this.turnEndMinMemoryOverrides.set(seat, minimum);
        }
    }
    /** Current gauge value, turn-relative (positive favours the turn player). */
    get value() {
        return this.state.memory;
    }
    /** Memory from a given seat's perspective (source Player.MemoryForPlayer). */
    memoryFor(seat) {
        return seat === this.state.turnSeat ? this.state.memory : -this.state.memory;
    }
    /**
     * Has the gauge crossed to the opponent of `turnSeat`, ending the turn? True when
     * the non-turn player's memory has reached the turn-end minimum (source EndTurnCheck).
     */
    hasCrossedToOpponent(minMemory = this.turnEndMinMemoryFor()) {
        const opponentSeat = (1 - this.state.turnSeat);
        return this.memoryFor(opponentSeat) >= minMemory;
    }
    /** Active effect override for the current turn's opponent-side end threshold. */
    turnEndMinMemoryFor(seat = this.state.turnSeat) {
        return this.turnEndMinMemoryOverrides.get(seat) ?? DEFAULT_TURN_END_MIN_MEMORY;
    }
    /** Raise the threshold for a seat; multiple continuous effects combine by maximum. */
    setTurnEndMinMemory(seat, minimum) {
        const target = this.turnEndMinMemoryStaging ?? this.turnEndMinMemoryOverrides;
        const current = target.get(seat) ?? DEFAULT_TURN_END_MIN_MEMORY;
        if (minimum > current)
            target.set(seat, minimum);
    }
    /**
     * Open a staged re-derivation of the continuous threshold tier.
     *
     * The turn-end condition is read SYNCHRONOUSLY (MainPhaseController.checkTurnEnd, the
     * attack gate, the attack-target projection) while the continuous pass that produces it
     * is ASYNCHRONOUS: any awaiting continuous effect ordered ahead of the one raising the
     * threshold yields mid-pass. Clearing the live map up front therefore made the gauge
     * report the default of 1 for the duration of that await, and a turn-end check landing
     * in the window (for example the one `onCombatComplete` runs after an attack) ended a
     * turn that BT17-069's inherited "the turn end condition is the opponent having 3 or
     * more memory" was still keeping open (KB Q2831).
     *
     * So the pass writes into a staging map and {@link commitTurnEndMinMemoryRecompute}
     * swaps it in at the end: readers always see the last COMPLETE snapshot, never a
     * half-derived one.
     */
    beginTurnEndMinMemoryRecompute() {
        this.turnEndMinMemoryStaging = new Map();
    }
    /** Publish the staged tier as the live one. A pass that staged nothing clears the tier. */
    commitTurnEndMinMemoryRecompute() {
        if (this.turnEndMinMemoryStaging === undefined)
            return;
        const staged = this.turnEndMinMemoryStaging;
        this.turnEndMinMemoryStaging = undefined;
        this.turnEndMinMemoryOverrides.clear();
        for (const [seat, minimum] of staged)
            this.turnEndMinMemoryOverrides.set(seat, minimum);
    }
    /** Drop the continuous threshold tier outright (isolated callers and tests). */
    clearTurnEndMinMemoryOverrides() {
        this.turnEndMinMemoryStaging = undefined;
        this.turnEndMinMemoryOverrides.clear();
    }
    /**
     * Add `amount` memory in the turn player's favour; clamps and emits. The seatless
     * form the effect Primitives are written against (card-module contract /
     * EffectContext.Primitives.gainMemory): an effect resolving on its controller's
     * turn gains memory for that controller, the common case. A negative `amount`
     * hands memory to the opponent. Effects that must add memory to a SPECIFIC seat
     * (e.g. an opponent gaining memory) call `addMemoryForSeat`.
     */
    gainMemory(amount, reason = "gainMemory") {
        this.addMemoryForSeat(this.state.turnSeat, amount, reason);
    }
    setMemory(value, reason = "setMemory") {
        this.setAbsolute(value, reason);
    }
    /**
     * Add `amount` to `seat`'s own-perspective memory (source `Player.AddMemory`).
     * Translates the seat-relative gain into the turn-relative store: adding for the
     * turn player raises `memory`; adding for the opponent lowers it. Clamps and
     * emits. `amount === 0` is a no-op (the source explicit `plusMemory == 0` short
     * circuit).
     *
     * The documented rules additionally gates a positive add behind `CanAddMemory` (a +10 ceiling
     * plus `ICannotAddMemoryEffect` vetoes). The ceiling is enforced by the clamp;
     * the effect-driven veto is `canGainMemory`'s injected `memoryGainPolicy` check.
     */
    addMemoryForSeat(seat, amount, reason = "addMemory", opts) {
        if (amount === 0) {
            return;
        }
        if (amount > 0 && !this.canGainMemory(seat, opts?.isTamerEffect ?? false)) {
            return;
        }
        const delta = seat === this.state.turnSeat ? amount : -amount;
        this.setAbsolute(this.state.memory + delta, reason);
    }
    setMemoryForSeat(seat, value, reason = "setMemory") {
        if (value > this.memoryFor(seat) && !this.canGainMemory(seat)) {
            return;
        }
        const raw = seat === this.state.turnSeat ? value : -value;
        this.setAbsolute(raw, reason);
    }
    /**
     * Whether `seat` may currently gain memory (source `Player.CanAddMemory`): false at
     * the +10 own-perspective ceiling, or when a memory-locking static effect forbids
     * it. The ceiling is checked here; `ICannotAddMemoryEffect` equivalents are checked
     * via the injected `memoryGainPolicy` (backed by
     * `ContinuousEffectLedger.canGainMemoryFromEffect`).
     */
    canGainMemory(seat, isTamerEffect = false) {
        if (this.memoryFor(seat) >= MEMORY_MAX)
            return false;
        return this.memoryGainPolicy(seat, { isTamerEffect });
    }
    /**
     * Reset the gauge for the player who is about to take the turn after a manual pass
     * (source EndTurnProcess: Memory := +/-3 for the new turn player). Call this with the
     * gauge already expressed relative to the incoming turn player.
     */
    resetForPassedTurn(reason = "passTurn") {
        this.setAbsolute(PASS_TURN_MEMORY, reason);
    }
    /**
     * Largest memory cost `seat` can afford right now (source Player.MaxMemoryCost):
     * the distance, in `seat`'s own perspective, down to the gauge's far extreme.
     * In the turn-relative convention this is `memoryFor(seat) - MEMORY_MIN`.
     */
    maxCostFor(seat) {
        return this.memoryFor(seat) - MEMORY_MIN;
    }
    /** Whether `seat` can pay `cost` memory (0 <= cost <= MaxMemoryCost). */
    canPay(seat, cost) {
        return cost >= 0 && cost <= this.maxCostFor(seat);
    }
    /**
     * Pay `cost` memory as `seat` (source cost payment): the paying seat's own
     * perspective drops by `cost`, mirrored into the turn-relative gauge and clamped.
     * Paying as the turn player moves the gauge toward (and possibly across) the
     * opponent's side, which is the rulebook signal the turn passes — that transition
     * is the turn state machine's concern, not this method's. No-op for non-positive
     * cost. Returns the gauge value after.
     */
    pay(seat, cost, reason = "payCost") {
        if (cost > 0) {
            // Turn player's perspective == +memory, so paying lowers `memory`; the
            // non-turn player's perspective == -memory, so paying raises it.
            const delta = seat === this.state.turnSeat ? -cost : cost;
            this.setAbsolute(this.state.memory + delta, reason);
        }
        return this.state.memory;
    }
    setAbsolute(next, reason) {
        const from = this.state.memory;
        const clamped = Math.max(MEMORY_MIN, Math.min(MEMORY_MAX, Math.trunc(next)));
        if (clamped === from) {
            return;
        }
        this.state.memory = clamped;
        this.emit({ kind: "memoryChanged", from, to: clamped, reason });
    }
}
function readThresholds(value) {
    if (value === null ||
        typeof value !== "object" ||
        !("version" in value) ||
        value.version !== 1 ||
        !("turnEndMinMemoryOverrides" in value) ||
        !Array.isArray(value.turnEndMinMemoryOverrides)) {
        throw new Error("Invalid memory threshold snapshot");
    }
    const thresholds = new Map();
    for (const entry of value.turnEndMinMemoryOverrides) {
        if (!Array.isArray(entry) || entry.length !== 2) {
            throw new Error("Invalid memory threshold entry");
        }
        const [seat, minimum] = entry;
        if ((seat !== 0 && seat !== 1) ||
            typeof minimum !== "number" ||
            !Number.isFinite(minimum) ||
            minimum < DEFAULT_TURN_END_MIN_MEMORY ||
            thresholds.has(seat)) {
            throw new Error("Invalid or duplicate memory threshold entry");
        }
        thresholds.set(seat, minimum);
    }
    return thresholds;
}
