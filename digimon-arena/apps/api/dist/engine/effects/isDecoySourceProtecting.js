import { decoyMatches, decoySpecMatches } from "#api/engine/combat/keywords";
export function isDecoySourceProtecting(source, targetDefinition) {
    return source.specifiers !== undefined && source.specifiers.length > 0
        ? decoySpecMatches(source.specifiers, targetDefinition)
        : decoyMatches(source.sourceCardId, targetDefinition);
}
