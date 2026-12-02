import { getRankedSeason } from "#api/ranked/getRankedSeason";
export function getRankedConfig({ env = process.env, now = Date.now() } = {}) {
    const season = getRankedSeason(now);
    const formats = now < season.startsAt ? [] : season.formats;
    return { enabled: env.AEGIS_RANKED_ENABLED === "true", formats };
}
