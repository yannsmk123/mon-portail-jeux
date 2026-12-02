export function buildDeckCompositionKey({ mainDeck, eggDeck, format }) {
    return JSON.stringify([[...mainDeck].sort(), [...eggDeck].sort(), format ?? "standard"]);
}
