const digimonPrefix = "digimon:";
function getPortraitSlug(name) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}
export function getBotPortraitPath({ persona }) {
    if (persona.id.startsWith(digimonPrefix)) {
        return `/assets/bot-portraits/digimon/${getPortraitSlug(persona.displayName)}.webp`;
    }
    return `/assets/bot-portraits/characters/${persona.id}.webp`;
}
//# sourceMappingURL=getBotPortraitPath.js.map