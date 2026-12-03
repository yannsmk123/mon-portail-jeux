import { ALL_FAMOUS_DECKS, famousDeckById, famousDeckGroups, allCards, CardKind, formatCardViolation, formatCopyLimit, } from "@aegis/shared";
import { RANDOM_SET_BOT_DECK_PREFIX } from "@aegis/shared/decks/randomSetBotDeckPrefix";
import { validateDecklist } from "./deckValidation.js";
import { BOT_DECKS } from "./testDecks.js";
let poolDay = "";
const legalByFormat = new Map();
let grouped;
function refreshPools() {
    const today = new Date().toISOString().slice(0, 10);
    if (poolDay !== today) { poolDay = today; legalByFormat.clear(); grouped = undefined; }
}
function legalPreset(preset, format) {
    refreshPools();
    let cache = legalByFormat.get(format);
    if (!cache) { if (legalByFormat.size >= 24) legalByFormat.clear(); cache = new Map(); legalByFormat.set(format, cache); }
    if (!cache.has(preset)) cache.set(preset, validateDecklist(preset.decklist, { format }).ok);
    return cache.get(preset);
}
// V32: amortize the first standard random-deck validation across lobby time.
export async function warmStandardBotPool() {
    const start = Date.now();
    for (let i = 0; i < ALL_FAMOUS_DECKS.length; i += 8) {
        for (const preset of ALL_FAMOUS_DECKS.slice(i, i + 8)) legalPreset(preset, "standard");
        await new Promise(resolve => setTimeout(resolve, 50));
    }
    console.log("[Digimon V32] cache decks standard pret en " + (Date.now() - start) + " ms");
}
function findRandomSetPool(requestedDeckId) {
    if (!requestedDeckId?.startsWith(RANDOM_SET_BOT_DECK_PREFIX)) {
        return [];
    }
    const collection = requestedDeckId.slice(RANDOM_SET_BOT_DECK_PREFIX.length);
    refreshPools();
    return (grouped ??= famousDeckGroups()).find((group) => group.collection === collection)?.decks ?? [];
}
/**
 * The deck the bot actually sits down with, guaranteed to pass the same gate the room
 * applies to a human deck.
 *
 * `isFamousDeckAvailable` only asks whether every card exists and is not outright banned.
 * `validateDecklist` asks more: an announced-but-unreleased card is illegal outside beta battle mode, and a
 * banned *pair* is illegal even though each card is fine alone. A preset can therefore
 * be "available" and still be rejected at seating — which used to throw out of
 * `seatPlayer` and strand the room with an empty opponent seat.
 *
 * This runs the authoritative gate for both requested and random presets. If the
 * requested preset cannot be played, the bot draws from the same legal catalog pool.
 */
export function playableBotDeck(requestedDeckId, format = "standard") {
    const requested = requestedDeckId === undefined ? undefined : famousDeckById(requestedDeckId);
    if (requested && validateDecklist(requested.decklist, { format }).ok) {
        return { mainDeck: [...requested.decklist.mainDeck], eggDeck: [...requested.decklist.eggDeck] };
    }
    const isLegal = (preset) => legalPreset(preset, format);
    const setCandidates = findRandomSetPool(requestedDeckId).filter(isLegal);
    const candidates = setCandidates.length > 0 ? setCandidates : ALL_FAMOUS_DECKS.filter(isLegal);
    if (candidates.length > 0) {
        const selected = candidates[Math.floor(Math.random() * candidates.length)];
        if (!validateDecklist(selected.decklist, { format }).ok) {
            legalByFormat.delete(format);
            return playableBotDeck(requestedDeckId, format);
        }
        return { mainDeck: [...selected.decklist.mainDeck], eggDeck: [...selected.decklist.eggDeck] };
    }
    const fallback = BOT_DECKS.find((deck) => validateDecklist(deck, { format }).ok);
    if (fallback === undefined) {
        // The built-in pool is asserted legal at module load, so this is unreachable short of
        // a banlist edit that outlaws a starter deck. Surfacing it as an explicit failure beats
        // seating a deck the engine will reject mid-deal.
        const mainDeck = [];
        for (const card of allCards()) {
            if (card.kinds.includes(CardKind.DigiEgg) || formatCardViolation(card.cardId, format))
                continue;
            const count = Math.min(formatCopyLimit(card.cardId, format), 50 - mainDeck.length);
            mainDeck.push(...Array(count).fill(card.cardId));
            if (mainDeck.length === 50 && validateDecklist({ mainDeck, eggDeck: [] }, { format }).ok)
                return { mainDeck, eggDeck: [] };
        }
        throw new Error("no legal bot deck available");
    }
    return fallback;
}
