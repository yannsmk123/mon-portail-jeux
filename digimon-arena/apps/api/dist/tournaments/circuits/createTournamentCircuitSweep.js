import { logError } from "#api/logger";
import { finalizeTournamentCircuits } from "#api/tournaments/circuits/finalizeTournamentCircuits";
import { recordCircuitPoints } from "#api/tournaments/circuits/recordCircuitPoints";
import { scheduleCircuitTournaments } from "#api/tournaments/circuits/scheduleCircuitTournaments";
import { syncCircuitDiscord } from "#api/tournaments/circuits/syncCircuitDiscord";
import { createDiscordRestClient } from "#api/tournaments/discord/createDiscordRestClient";
import { getTournamentDiscordConfig } from "#api/tournaments/discord/getTournamentDiscordConfig";
import { startDueTournaments } from "#api/tournaments/lifecycle/startDueTournaments";
export function createTournamentCircuitSweep({ accounts, participants, bots, elimination, swiss, env = process.env, discord, intervalMs = 15_000, }) {
    const announce = createAnnouncer({ accounts, env, discord });
    let lastRunAt = Number.NEGATIVE_INFINITY;
    return {
        start: (now) => startDueTournaments({
            accounts,
            participants,
            bots,
            elimination,
            swiss,
            now,
        }),
        maintain: async (now) => {
            if (now - lastRunAt < intervalMs) {
                return 0;
            }
            lastRunAt = now;
            let total = 0;
            for (const [name, pass] of [
                ["schedule", () => scheduleCircuitTournaments({ accounts, now })],
                ["points", () => recordCircuitPoints({ accounts, now })],
                ["finalize", () => finalizeTournamentCircuits({ accounts, now })],
                ["discord", () => announce(now)],
            ]) {
                try {
                    total += await pass();
                }
                catch (error) {
                    logError(`[tournament-circuits] ${name} pass failed`, error);
                }
            }
            return total;
        },
    };
}
function createAnnouncer({ accounts, env, discord, }) {
    let config;
    try {
        config = getTournamentDiscordConfig(env);
    }
    catch (error) {
        logError("[tournament-circuits] invalid Discord configuration; circuit announcements disabled", error);
        return async () => 0;
    }
    if (!config) {
        return async () => 0;
    }
    const enabledConfig = config;
    const client = discord ?? createDiscordRestClient({ token: enabledConfig.token });
    return (now) => syncCircuitDiscord({
        accounts,
        config: enabledConfig,
        discord: client,
        now,
    });
}
