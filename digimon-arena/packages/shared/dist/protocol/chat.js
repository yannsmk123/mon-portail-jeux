export const CHAT_CHANNEL = "chat";
/** The tamer commands from Digimon World (PS1), shouted at the opponent as emotes. */
export const MATCH_EMOTES = [
    "offense",
    "moderate",
    "stayAway",
    "defense",
    "changeTarget",
    "runAway",
    "praise",
    "scold",
];
export const CHAT_TEXT_MAX_LENGTH = 120;
/** Minimum gap between two messages from the same sender. The server drops anything sooner. */
export const CHAT_COOLDOWN_MS = 1500;
export const SPECTATOR_NAME_MAX_LENGTH = 24;
/** Control characters and the bidirectional overrides that could reorder other UI text. */
const UNSAFE_CHARACTERS = new RegExp("[\\p{Cc}\\u202A-\\u202E\\u2066-\\u2069]", "gu");
/**
 * Collapses whitespace, strips control and bidirectional-override characters, and caps
 * the length in code points. Returns "" when nothing is left. Zero-width joiners stay so
 * composed emoji survive.
 */
export function normalizeChatText(text) {
    return Array.from(text.replace(UNSAFE_CHARACTERS, " ").replace(/\s+/g, " ").trim())
        .slice(0, CHAT_TEXT_MAX_LENGTH)
        .join("")
        .trim();
}
export function parseChatMessage(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload))
        return;
    const value = payload;
    if (value.kind === "emote") {
        return MATCH_EMOTES.includes(value.emote)
            ? { kind: "emote", emote: value.emote }
            : undefined;
    }
    if (value.kind === "text" && typeof value.text === "string" && value.text.length <= CHAT_TEXT_MAX_LENGTH * 4) {
        const text = normalizeChatText(value.text);
        return text ? { kind: "text", text } : undefined;
    }
    return;
}
//# sourceMappingURL=chat.js.map