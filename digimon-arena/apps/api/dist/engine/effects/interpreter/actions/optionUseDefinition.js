export function optionUseDefinition(definition) {
    return definition.isDualCard && definition.optionColorRequirements !== undefined
        ? { ...definition, colors: definition.optionColorRequirements }
        : definition;
}
