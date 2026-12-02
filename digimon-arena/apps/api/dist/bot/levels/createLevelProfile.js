import { resolveLevelConfig } from "#api/bot/levels/resolveLevelConfig";
import { weakenWeights } from "#api/bot/levels/weakenWeights";
import { BOT_PROFILES } from "#api/bot/profiles";
export function createLevelProfile({ difficulty, style }) {
    const scales = resolveLevelConfig({ difficulty, style }).weightScales;
    const profile = BOT_PROFILES[style];
    if (Object.keys(scales).length === 0) {
        return profile;
    }
    return { ...profile, weights: weakenWeights({ weights: profile.weights, scales }) };
}
