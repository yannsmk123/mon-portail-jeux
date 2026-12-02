import { CardImageLanguage } from "#shared/cards/CardImageLanguage";
import { getCardArts } from "#shared/cards/arts";
import { artRegionOf } from "#shared/cards/artRegionOf";
export function findCardArtForLanguage({ cardId, language }) {
    return getCardArts(cardId).find((art) => (artRegionOf(art.artId)?.value ?? CardImageLanguage.ENGLISH.value) === language);
}
//# sourceMappingURL=findCardArtForLanguage.js.map