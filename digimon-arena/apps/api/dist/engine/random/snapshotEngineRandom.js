export function snapshotEngineRandom({ engine }) {
    if (engine.randomStreams === undefined) {
        throw new Error("Engine random streams are not initialized");
    }
    return [engine.randomStreams[0].snapshot(), engine.randomStreams[1].snapshot()];
}
