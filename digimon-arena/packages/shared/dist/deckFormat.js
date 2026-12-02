import { getLimitedCardAvailability } from "#shared/cards/getLimitedCardAvailability";
import { banlistAsOf, BANLIST_AS_OF_DATE, bannedPairViolations } from "./banlist.js";
import { allProductLabels, releaseDateForCard, releaseDateForSet } from "./cards/cardPool.js";
import { getCardDefinition } from "./cards/registry.js";
export function historicalDeckFormats(asOf = BANLIST_AS_OF_DATE) {
    return allProductLabels().filter((id) => /^(BT|EX|ST|RB|AD)\d+$/.test(id) && releaseDateForSet(id) <= asOf);
}
export function isDeckFormat(value) {
    if (value === "standard" || value === "unlimited" || value === "pauper")
        return true;
    if (typeof value !== "string")
        return false;
    const [set, rules, extra] = value.split(":");
    return (historicalDeckFormats().includes(set) &&
        extra === undefined &&
        (rules === undefined || rules === "pauper" || rules === "unlimited"));
}
export function deckFormatSettings(format) {
    const [set = "all", rules] = format.split(":");
    return releaseDateForSet(set) === undefined
        ? { set: "all", rules: format }
        : { set: set, rules: (rules ?? "standard") };
}
export function createDeckFormat(set, rules) {
    return set === "all" ? rules : rules === "standard" ? set : `${set}:${rules}`;
}
export function formatIsUnlimited(format) {
    return deckFormatSettings(format).rules === "unlimited";
}
/** Old decks and clients have no format field. */
export function deckFormat(value, unlimited = false) {
    return isDeckFormat(value) ? value : unlimited ? "unlimited" : "standard";
}
export function formatBanlistDate(format) {
    return releaseDateForSet(deckFormatSettings(format).set) ?? BANLIST_AS_OF_DATE;
}
const formatBanlists = new Map();
export function formatCopyLimit(cardId, format) {
    const printed = getCardDefinition(cardId)?.maxCountInDeck ?? 4;
    if (formatIsUnlimited(format))
        return printed;
    const date = formatBanlistDate(format);
    let list = formatBanlists.get(date);
    if (!list) {
        list = banlistAsOf(date);
        formatBanlists.set(date, list);
    }
    const entry = list[cardId];
    return entry === undefined || entry.status === "banned_pair" ? printed : Math.min(printed, entry.count);
}
/** Rarity comes from the base card definition; cosmetic artwork cannot change legality. */
export function formatCardViolation(cardId, format) {
    const card = getCardDefinition(cardId);
    if (!card)
        return `unknown card: ${cardId}`;
    if (card.isToken || card.maxCountInDeck === 0)
        return `${cardId} cannot be included in a deck`;
    const { set, rules } = deckFormatSettings(format);
    if (rules === "pauper" && card.rarity !== "C" && card.rarity !== "U")
        return `${cardId} is not Common or Uncommon (Pauper allows C/U only)`;
    const cutoff = releaseDateForSet(set);
    if (cutoff !== undefined) {
        const released = getLimitedCardAvailability(cardId)?.legalDate ?? releaseDateForCard(card);
        if (released === undefined || released > cutoff)
            return `${cardId} is outside the ${set} card pool (through ${cutoff})`;
    }
    return undefined;
}
export function formatRestrictionLabel(cardId, format) {
    if (formatCardViolation(cardId, format))
        return "OUTSIDE FORMAT";
    const cap = formatCopyLimit(cardId, format);
    if (cap === 0)
        return "BANNED";
    if (cap < (getCardDefinition(cardId)?.maxCountInDeck ?? 4))
        return `LIMIT ${cap}`;
    return undefined;
}
export function formatPairViolations(cardIds, format) {
    return formatIsUnlimited(format) ? [] : bannedPairViolations(cardIds, formatBanlistDate(format));
}
//# sourceMappingURL=deckFormat.js.map