import { describeEffect } from "#api/engine/effects/interpreter/describe";
import { GRANTED_EFFECT_LIBRARY } from "#api/engine/effects/interpreter/grantedEffects";
export function getGrantedEffectText(token) {
    if (token.startsWith("["))
        return token;
    const libraryEntry = GRANTED_EFFECT_LIBRARY[token];
    const effects = libraryEntry === undefined ? [] : Array.isArray(libraryEntry) ? libraryEntry : [libraryEntry];
    return effects.length === 0 ? token : effects.map(describeEffect).join(" ");
}
