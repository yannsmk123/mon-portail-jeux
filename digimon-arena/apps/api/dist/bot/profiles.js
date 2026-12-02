import { BotStyle } from "@aegis/shared/bot/BotStyle";
import { isBotStyle } from "@aegis/shared/bot/isBotStyle";
const BALANCED_WEIGHTS = {
    securityAttack: 5,
    lethal: 1_000,
    securityRisk: 0.35,
    blockerRisk: 0.8,
    retaliation: 0.25,
    removal: 1,
    loss: 1.1,
    dpGain: 0.8,
    levelGain: 1.5,
    digivolveDraw: 2,
    breedingGrowth: 1.5,
    downgrade: 8,
    playBody: 0.9,
    tamer: 3.5,
    option: 2.5,
    optionIdleDiscount: 0.4,
    activate: 2,
    memorySpend: 0.3,
    memoryHandover: 1,
    crossZero: 1,
    crossZeroPerReadyAttacker: 2,
    securityDefend: 4.5,
    criticalSecurityMultiplier: 2.5,
    blockThreshold: 0,
    barrierThreshold: 6,
    deployLevel: 4,
    actionThreshold: 0,
};
/**
 * Races the opponent's security: attacks earlier and into worse odds, spends memory
 * freely to develop threats, and keeps blockers back only when the block is clearly
 * profitable.
 */
const AGGRESSIVE_WEIGHTS = {
    ...BALANCED_WEIGHTS,
    securityAttack: 8,
    securityRisk: 0.12,
    blockerRisk: 0.4,
    retaliation: 0.08,
    loss: 0.8,
    playBody: 1.1,
    memoryHandover: 0.7,
    securityDefend: 2.5,
    criticalSecurityMultiplier: 2,
    blockThreshold: 2,
    barrierThreshold: 9,
    deployLevel: 3,
};
/**
 * Develops the board and protects its security: attacks only when the maths is clearly
 * favourable, keeps ＜Blocker＞ bodies up, and rarely hands the opponent memory.
 */
const DEFENSIVE_WEIGHTS = {
    ...BALANCED_WEIGHTS,
    securityAttack: 3,
    securityRisk: 0.7,
    blockerRisk: 1,
    retaliation: 0.3,
    removal: 2.5,
    loss: 1.5,
    dpGain: 1.2,
    levelGain: 2.2,
    playBody: 1.2,
    memoryHandover: 1.3,
    crossZero: 1.8,
    crossZeroPerReadyAttacker: 2.6,
    securityDefend: 7,
    criticalSecurityMultiplier: 3,
    blockThreshold: -4,
    barrierThreshold: 4,
    deployLevel: 4,
};
export const BOT_PROFILES = {
    balanced: { name: "balanced", weights: BALANCED_WEIGHTS },
    aggressive: { name: "aggressive", weights: AGGRESSIVE_WEIGHTS },
    defensive: { name: "defensive", weights: DEFENSIVE_WEIGHTS },
};
export const DEFAULT_BOT_PROFILE = BOT_PROFILES.balanced;
export const BOT_PROFILE_NAMES = Object.values(BotStyle).map((entry) => entry.value);
/** Resolve a profile by name, or hand back an explicit profile unchanged. */
export function resolveBotProfile(profile) {
    if (profile === undefined)
        return DEFAULT_BOT_PROFILE;
    if (typeof profile === "string")
        return BOT_PROFILES[profile] ?? DEFAULT_BOT_PROFILE;
    return profile;
}
export function isBotProfileName(value) {
    return isBotStyle(value);
}
