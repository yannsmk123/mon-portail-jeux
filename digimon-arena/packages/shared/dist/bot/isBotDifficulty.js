import { BotDifficulty } from "#shared/bot/BotDifficulty";
export function isBotDifficulty(value) {
    return typeof value === "string" && Object.values(BotDifficulty).some((entry) => entry.value === value);
}
//# sourceMappingURL=isBotDifficulty.js.map