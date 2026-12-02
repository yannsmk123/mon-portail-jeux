import { TournamentResultStore } from "#api/tournaments/results/TournamentResultStore";
export function createTournamentResultSweep({ accounts, standings, intervalMs = 15_000, }) {
    const store = new TournamentResultStore(accounts);
    let lastRunAt = Number.NEGATIVE_INFINITY;
    return async (now) => {
        if (now - lastRunAt < intervalMs) {
            return 0;
        }
        lastRunAt = now;
        return store.sweepFinishedTournaments({ standings, now });
    };
}
