import { loadBotExperiment } from "#api/bot/experiment/loadBotExperiment";
import { log } from "#api/logger";
let active;
let loading;
async function activate(environment) {
    const experiment = await loadBotExperiment(environment);
    if (experiment === undefined) {
        return;
    }
    if (environment.AEGIS_BOT_HEURISTIC || environment.AEGIS_BOT_CHECKPOINT) {
        log(`[bot-experiment] ${experiment.id} stays off because an explicit bot policy is configured`);
        return;
    }
    active = experiment;
    log(`[bot-experiment] ${experiment.id} started`, { arms: experiment.arms });
}
export async function startBotExperiment(environment) {
    if (active !== undefined || loading !== undefined) {
        throw new Error("The bot experiment is already started");
    }
    loading = activate(environment);
    try {
        await loading;
    }
    finally {
        loading = undefined;
    }
}
export async function stopBotExperiment() {
    await loading?.catch(() => undefined);
    active = undefined;
}
export function getActiveBotExperiment() {
    return active;
}
