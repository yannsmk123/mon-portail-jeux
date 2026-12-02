import { deckLegality, getCardDefinition } from "@aegis/shared";
import { isBetaOnlyCard } from "@aegis/shared/cards/cardPool";
export function isEligibleCommunityDeck({ deck, format, betaAllowed }) {
    if (!deckLegality(deck, { format }).legal)
        return false;
    return (betaAllowed ||
        ![...deck.mainDeck, ...deck.eggDeck].some((id) => {
            const card = getCardDefinition(id);
            return card !== undefined && isBetaOnlyCard(card);
        }));
}
