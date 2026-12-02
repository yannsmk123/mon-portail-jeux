import { runMatchupGame } from "#api/deckSimulation/runMatchupGame";
import { exportPlayerReplay } from "#api/replays/inputs/export";
async function exportReplayFile(record) {
    if (record === undefined)
        return undefined;
    const exported = await exportPlayerReplay(record);
    return exported.divergences.length === 0 ? new Uint8Array(exported.file) : undefined;
}
export async function runMatchupJob({ task, signal, now = Date.now, onGame }) {
    const { opponents, gamesPerOpponent } = task.request;
    const samplesPerOpponent = Math.max(1, Math.floor(task.sampleLimit / opponents.length));
    let recorded = 0;
    for (let opponentIndex = 0; opponentIndex < opponents.length; opponentIndex++) {
        for (let game = 0; game < gamesPerOpponent; game++) {
            if (signal.aborted)
                return "cancelled";
            if (now() >= task.deadlineEpochMs)
                return "timed-out";
            const index = opponentIndex * gamesPerOpponent + game;
            const playerFirst = game % 2 === 0;
            const recordReplay = game < samplesPerOpponent && recorded < task.sampleLimit;
            const outcome = await runMatchupGame({
                deck: task.request.deck,
                opponent: opponents[opponentIndex].deck,
                seed: (task.seed + index * 7919) >>> 0,
                playerFirst,
                recordReplay,
                signal,
            });
            if (signal.aborted)
                return "cancelled";
            if (recordReplay)
                recorded++;
            const { replay, ...summary } = outcome;
            const replayFile = outcome.result === undefined ? undefined : await exportReplayFile(replay);
            if (signal.aborted)
                return "cancelled";
            onGame({
                index,
                opponentIndex,
                playerFirst,
                outcome: summary,
                ...(replayFile === undefined ? {} : { replayFile }),
            });
            await new Promise((resolve) => setImmediate(resolve));
        }
    }
    return "completed";
}
