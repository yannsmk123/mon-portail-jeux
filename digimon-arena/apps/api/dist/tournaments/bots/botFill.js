import { createHash } from "node:crypto";
import { BOT_PROFILE_NAMES } from "../../bot/profiles.js";
import { MINIMUM_ELIMINATION_FIELD } from "../elimination/index.js";
/**
 * Themed names for seated bots. Distinct from each other because a room refuses two players with
 * the same display name, and recognisably not people so a bracket never misrepresents who is
 * playing.
 */
export const BOT_DISPLAY_NAMES = Object.freeze([
    "Agumon Unit",
    "Gabumon Unit",
    "Patamon Unit",
    "Tentomon Unit",
    "Palmon Unit",
    "Gomamon Unit",
    "Biyomon Unit",
    "Veemon Unit",
    "Guilmon Unit",
    "Renamon Unit",
    "Impmon Unit",
    "Terriermon Unit",
    "Hawkmon Unit",
    "Armadillomon Unit",
    "Wormmon Unit",
    "Dorumon Unit",
]);
/** The largest power of two that still fits the advertised capacity. */
function capacityCeiling(maxPlayers) {
    if (maxPlayers < 2)
        return 0;
    return 2 ** Math.floor(Math.log2(maxPlayers));
}
/** The next power of two at or above the confirmed field. */
function nextPowerOfTwo(participants) {
    return 2 ** Math.ceil(Math.log2(Math.max(participants, 1)));
}
export function planBotFill(input) {
    if (input.confirmedHumans < MINIMUM_ELIMINATION_FIELD)
        return { kind: "cancel", reason: "below_minimum" };
    if (!input.allowBots)
        return { kind: "none", reason: "bots_not_allowed" };
    const ceiling = capacityCeiling(input.maxPlayers);
    const targetSize = Math.min(nextPowerOfTwo(input.confirmedHumans), ceiling);
    const missing = targetSize - input.confirmedHumans;
    if (missing <= 0)
        return { kind: "none", reason: "field_already_full" };
    if (input.decks.length === 0)
        return { kind: "none", reason: "no_legal_bot_deck" };
    const offset = rotationOffset(input.seed);
    const bots = [];
    for (let index = 0; index < missing; index += 1) {
        bots.push({
            index,
            displayName: BOT_DISPLAY_NAMES[(offset + index) % BOT_DISPLAY_NAMES.length],
            profile: pickProfile({ input, rotation: offset + index }),
            deckVersion: input.decks[(offset + index) % input.decks.length].deckVersion,
        });
    }
    return { kind: "fill", targetSize, bots };
}
/**
 * Where the rotations start. Derived from the seed rather than fixed at zero so two events of the
 * same size do not field the identical line-up, and derived rather than random so one event always
 * fields the same one.
 */
function pickProfile({ input, rotation }) {
    if (input.randomStyles && input.drawStyle) {
        const index = Math.min(Math.floor(input.drawStyle() * BOT_PROFILE_NAMES.length), BOT_PROFILE_NAMES.length - 1);
        return BOT_PROFILE_NAMES[index];
    }
    return BOT_PROFILE_NAMES[rotation % BOT_PROFILE_NAMES.length];
}
function rotationOffset(seed) {
    const digest = createHash("sha256").update(`aegis-bot-fill:${seed}`).digest();
    return digest.readUInt32BE(0) % 2 ** 16;
}
