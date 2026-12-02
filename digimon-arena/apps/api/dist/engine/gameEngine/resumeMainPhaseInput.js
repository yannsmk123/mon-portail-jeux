export async function resumeMainPhaseInput({ engine, seat }) {
    if (engine.mainEntryPending || engine.deferredEndPhaseSeat !== undefined) {
        throw new Error("Main continuation requires a completed phase entry");
    }
    const ending = engine.mainPhase.run(seat);
    engine.projection.syncMainPhaseAffordances();
    try {
        return await ending;
    }
    finally {
        engine.projection.syncMainPhaseAffordances();
    }
}
