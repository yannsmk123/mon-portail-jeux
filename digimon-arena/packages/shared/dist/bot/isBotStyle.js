import { BotStyle } from "#shared/bot/BotStyle";
export function isBotStyle(value) {
    return typeof value === "string" && Object.values(BotStyle).some((entry) => entry.value === value);
}
//# sourceMappingURL=isBotStyle.js.map