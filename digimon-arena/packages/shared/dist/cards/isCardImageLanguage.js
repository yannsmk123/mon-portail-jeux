import { CardImageLanguage } from "#shared/cards/CardImageLanguage";
export function isCardImageLanguage(value) {
    return typeof value === "string" && Object.values(CardImageLanguage).some((entry) => entry.value === value);
}
//# sourceMappingURL=isCardImageLanguage.js.map