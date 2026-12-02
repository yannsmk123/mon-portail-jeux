import { measureStyleEvents } from "#api/bot/style/measureStyleEvents";
import { runReplay } from "#api/replays/inputs/run";
export async function measureStyle({ replay }) {
    const events = [];
    const run = await runReplay(replay, {
        stopOnDivergence: true,
        onBatch: (_state, batch) => {
            events.push(...batch);
        },
    });
    if (run.divergences.length > 0 || run.applied !== replay.inputs.length) {
        throw new Error("Cannot measure style from a divergent replay");
    }
    return measureStyleEvents({ events });
}
