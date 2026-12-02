import { SeededRandom } from "#api/engine/random/SeededRandom";
export function restoreEngineRandom({ engine, snapshots }) {
    const streams = [
        SeededRandom.restore({ snapshot: snapshots[0], randomKey: engine.hooks.randomKey }),
        SeededRandom.restore({ snapshot: snapshots[1], randomKey: engine.hooks.randomKey }),
    ];
    engine.randomStreams = streams;
    engine.rngForSeat = (seat) => () => streams[seat].next();
}
