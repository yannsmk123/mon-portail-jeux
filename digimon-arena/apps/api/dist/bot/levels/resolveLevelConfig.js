import { BOT_LEVEL_CONFIGS } from "#api/bot/levels/BOT_LEVEL_CONFIGS";
import { STYLE_TEMPERATURE_SCALES } from "#api/bot/levels/STYLE_TEMPERATURE_SCALES";
export function resolveLevelConfig({ difficulty, style }) {
    const { styleOverrides, ...config } = BOT_LEVEL_CONFIGS[difficulty];
    const overrides = styleOverrides;
    const override = overrides[style] ?? {};
    return {
        ...config,
        temperature: override.temperature ?? config.temperature * STYLE_TEMPERATURE_SCALES[style],
        weightScales: { ...config.weightScales, ...override.weightScales },
        searchSimulations: override.searchSimulations ?? config.searchSimulations,
        searchCandidateLimit: override.searchCandidateLimit ?? config.searchCandidateLimit,
        searchStyle: override.searchStyle ?? style,
    };
}
