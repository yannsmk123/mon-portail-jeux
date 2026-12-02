import { PendingDecision } from "@aegis/shared";
export class MulliganCoordinator {
    constructor(state, transport) {
        this.state = state;
        this.transport = transport;
        this.seq = 0;
    }
    getRuntimeState() {
        this.assertSnapshotBoundary();
        return { sequence: this.seq };
    }
    restoreRuntimeState(state) {
        this.assertSnapshotBoundary();
        if (state === null ||
            typeof state !== "object" ||
            !("sequence" in state) ||
            typeof state.sequence !== "number" ||
            !Number.isSafeInteger(state.sequence) ||
            state.sequence < 0) {
            throw new Error("Invalid mulligan sequence state");
        }
        this.seq = state.sequence;
    }
    assertSnapshotBoundary() {
        if (this.open !== undefined || this.state.pendingDecision !== undefined) {
            throw new Error("Cannot snapshot or restore an open mulligan request");
        }
    }
    /** Is a mulligan window currently open (awaiting a `mulligan` intent)? */
    get isOpen() {
        return this.open !== undefined;
    }
    /** The seat whose mulligan window is open, if any. */
    get pendingSeat() {
        return this.open?.seat;
    }
    /**
     * Open the mulligan window for `seat` and resolve when its `mulligan` intent
     * arrives. Resolves to `keep` (true = keep the hand, false = the player chose to
     * redraw). Throws if a window is already open (the engine must sequence seats).
     */
    request(seat) {
        if (this.open !== undefined) {
            throw new Error("MulliganCoordinator.request called while a mulligan window is open");
        }
        this.seq += 1;
        const decisionId = `mull-${this.seq}`;
        const req = {
            decisionId,
            seat,
            kind: "mulligan",
            promptText: "Redraw your opening hand?",
        };
        const pending = new PendingDecision();
        pending.decisionId = decisionId;
        pending.seat = seat;
        pending.kind = "mulligan";
        pending.promptText = req.promptText;
        pending.payloadJson = "";
        this.state.pendingDecision = pending;
        return new Promise((resolve) => {
            this.open = { seat, decisionId, resolve };
            this.transport.requestDecision(seat, req);
        });
    }
    /**
     * Apply a `mulligan` intent. Returns true when it matched the open window (correct
     * seat) and was accepted; false otherwise so the engine can reject the intent
     * without touching state.
     */
    answer(seat, keep) {
        const open = this.open;
        if (open === undefined)
            return false;
        if (open.seat !== seat)
            return false;
        this.resolveOpen(keep);
        return true;
    }
    /** Abandon an open window (match ended / seat left): resolve as "keep" so setup unwinds. */
    cancel() {
        if (this.open !== undefined)
            this.resolveOpen(true);
    }
    resolveOpen(keep) {
        const open = this.open;
        if (open === undefined)
            return;
        this.open = undefined;
        this.state.pendingDecision = undefined;
        open.resolve(keep);
    }
}
