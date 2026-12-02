import { CardKind } from "@aegis/shared";
export function activeDualFaceDefinition(definition, useAsOption) {
    if (!definition.isDualCard)
        return definition;
    const inactiveKind = useAsOption ? CardKind.Digimon : CardKind.Option;
    return { ...definition, kinds: definition.kinds.filter((kind) => kind !== inactiveKind) };
}
