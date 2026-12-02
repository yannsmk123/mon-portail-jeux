import { getReplaySearchWindow } from "#api/bot/evolution/getReplaySearchWindow";
import { actionKey, informationKey } from "#api/bot/evolution/mcts";
function findRootAction(root, window, index) {
    const key = actionKey(window, index);
    return root.actions.findIndex((_, action) => actionKey(root, action) === key);
}
function isRecordedPlay(recorded, chosen) {
    return recorded.type === "playCard" && chosen.type === "playCard" && recorded.instanceId === chosen.instanceId;
}
function isProducedBy(input, position) {
    if (input?.kind !== "intent" || input.seat !== position.seat || input.ok !== true) {
        return false;
    }
    return (JSON.stringify(input.intent) === JSON.stringify(position.intent) || isRecordedPlay(input.intent, position.intent));
}
export function createChangedPositionTracker({ engine, seat, replay }) {
    const pending = [];
    const skipped = { unmapped: 0, unrecorded: 0 };
    function getRoot() {
        try {
            return getReplaySearchWindow({ engine, seat });
        }
        catch {
            return undefined;
        }
    }
    function observe({ window, candidate, baseline }) {
        if (window.kind !== "main" || candidate === baseline) {
            return;
        }
        const root = getRoot();
        const candidateAction = root === undefined ? -1 : findRootAction(root, window, candidate);
        const baselineAction = root === undefined ? -1 : findRootAction(root, window, baseline);
        if (root === undefined || candidateAction < 0 || baselineAction < 0) {
            skipped.unmapped += 1;
            return;
        }
        pending.push({
            inputIndex: replay.nextInputIndex(),
            seat,
            information: informationKey(root),
            turn: window.observation.turn,
            candidateAction,
            baselineAction,
            intent: structuredClone(window.actions[candidate].intent),
        });
    }
    function getPositions(record) {
        const recorded = pending.filter((position) => isProducedBy(record.inputs[position.inputIndex], position));
        skipped.unrecorded = pending.length - recorded.length;
        return recorded.map(({ intent: _intent, ...position }) => position);
    }
    return { observe, getPositions, skipped };
}
