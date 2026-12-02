import artsJson from "./data/arts.json" with { type: "json" };
import regionalArtsJson from "./data/regional-arts.json" with { type: "json" };
import { cardData } from "./data/index.js";
const encodedArtSources = [artsJson, regionalArtsJson];
const decodedAlternateArts = new Map();
function decodeArts(encodedArts, cardId) {
    const encoded = Object.hasOwn(encodedArts.cards, cardId) ? encodedArts.cards[cardId] : [];
    return encoded.map(([suffix, labelIndex, imageId]) => {
        const artId = `${cardId}${suffix}`;
        return { artId, imageId: imageId ?? artId, label: encodedArts.labels[labelIndex] ?? "" };
    });
}
function getAlternateArts(cardId) {
    const cached = decodedAlternateArts.get(cardId);
    if (cached) {
        return cached;
    }
    const decoded = encodedArtSources.flatMap((encodedArts) => decodeArts(encodedArts, cardId));
    decodedAlternateArts.set(cardId, decoded);
    return decoded;
}
/** Cosmetic printing IDs never become the card's rules identity. */
export function getCardArts(cardId) {
    const base = {
        artId: cardId,
        imageId: (Object.hasOwn(cardData, cardId) ? cardData[cardId]?.imageId : undefined) ?? cardId,
        label: "Original art",
    };
    return [base, ...getAlternateArts(cardId)];
}
/** Reject foreign/unknown printing IDs and retain compatibility with older decks. */
export function resolveCardArt(cardId, artId) {
    const arts = getCardArts(cardId);
    return arts.find((art) => art.artId === artId) ?? arts[0];
}
//# sourceMappingURL=arts.js.map