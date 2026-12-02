import { SnapshotContinuationInputKind } from "#api/engine/snapshot/SnapshotContinuationInputKind";
export function applySnapshotContinuationInput({ engine, input }) {
    switch (input.kind) {
        case SnapshotContinuationInputKind.INTENT.value:
            engine.applyIntent(input.seat, structuredClone(input.intent));
            return;
        case SnapshotContinuationInputKind.EXPIRE_COMBAT_WINDOW.value:
            engine.expireCombatWindow();
            return;
        case SnapshotContinuationInputKind.EXPIRE_MATCH_TIMER.value:
            engine.expireMatchTimer(input.seat);
            return;
        case SnapshotContinuationInputKind.DISCONNECT.value:
            engine.handleDisconnect(input.seat, input.consented);
            return;
        case SnapshotContinuationInputKind.RECONNECT.value:
            engine.handleReconnect(input.seat);
            return;
    }
}
