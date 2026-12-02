import { resolveLevelConfig } from "#api/bot/levels/resolveLevelConfig";
export function levelTemperature({ difficulty, style }) {
    return resolveLevelConfig({ difficulty, style }).temperature;
}
