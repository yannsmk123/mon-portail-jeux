import type { Seat } from "../schema/enums.js";
import type { BotLine } from "../bot/BotLine.js";
export declare const CHAT_CHANNEL: "chat";
/** The tamer commands from Digimon World (PS1), shouted at the opponent as emotes. */
export declare const MATCH_EMOTES: readonly ["offense", "moderate", "stayAway", "defense", "changeTarget", "runAway", "praise", "scold"];
export type MatchEmote = (typeof MATCH_EMOTES)[number];
export declare const CHAT_TEXT_MAX_LENGTH = 120;
/** Minimum gap between two messages from the same sender. The server drops anything sooner. */
export declare const CHAT_COOLDOWN_MS = 1500;
export type ChatMessage = {
    kind: "emote";
    emote: MatchEmote;
} | {
    kind: "text";
    text: string;
} | {
    kind: "botLine";
    line: BotLine;
    text: string;
    cardId?: string;
};
/**
 * A spectator writes under the name it joined with, cleaned up by the server. A name that
 * is empty, offensive or a player's own is withheld, and clients fall back to "Spectator
 * <number>". `sessionId` lets that spectator's client recognise its own messages.
 */
export type ChatSender = {
    kind: "player";
    seat: Seat;
} | {
    kind: "spectator";
    sessionId: string;
    number: number;
    name?: string;
};
export declare const SPECTATOR_NAME_MAX_LENGTH = 24;
export interface ChatBroadcast {
    sender: ChatSender;
    message: ChatMessage;
}
/**
 * Collapses whitespace, strips control and bidirectional-override characters, and caps
 * the length in code points. Returns "" when nothing is left. Zero-width joiners stay so
 * composed emoji survive.
 */
export declare function normalizeChatText(text: string): string;
export declare function parseChatMessage(payload: unknown): ChatMessage | undefined;
//# sourceMappingURL=chat.d.ts.map