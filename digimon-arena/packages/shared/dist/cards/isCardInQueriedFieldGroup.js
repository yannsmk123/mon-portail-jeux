import { effectiveStaticTraits, sameTrait } from "#shared/cards/effectiveTraits";
import { findFieldGroupTraitsInQuery } from "#shared/cards/findFieldGroupTraitsInQuery";
export function isCardInQueriedFieldGroup({ card, query }) {
    const groupTraits = findFieldGroupTraitsInQuery(query);
    if (groupTraits.length === 0) {
        return false;
    }
    return effectiveStaticTraits(card).some((trait) => groupTraits.some((groupTrait) => sameTrait(trait, groupTrait)));
}
//# sourceMappingURL=isCardInQueriedFieldGroup.js.map