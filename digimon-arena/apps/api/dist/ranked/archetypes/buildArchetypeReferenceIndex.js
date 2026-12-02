import { countDeckCards } from "#api/ranked/archetypes/countDeckCards";
export function buildArchetypeReferenceIndex(references) {
    const copiesByCard = new Map();
    const presentationByArchetype = new Map();
    for (const [reference, { archetype, mainDeck, presentation }] of references.entries()) {
        if (!presentationByArchetype.has(archetype)) {
            presentationByArchetype.set(archetype, presentation);
        }
        for (const [card, copies] of countDeckCards(mainDeck)) {
            const entries = copiesByCard.get(card) ?? [];
            entries.push({ reference, copies });
            copiesByCard.set(card, entries);
        }
    }
    return { archetypes: references.map((reference) => reference.archetype), copiesByCard, presentationByArchetype };
}
