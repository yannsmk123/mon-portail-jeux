import { KeywordReaction } from "#api/engine/effects/KeywordReaction";
const precedingActivationIdentities = new Set(Object.values(KeywordReaction)
    .filter((reaction) => reaction.precedesCardReactions)
    .map((reaction) => reaction.value));
export function isKeywordReactionPrecedingCardReactions(activationIdentity) {
    return activationIdentity !== undefined && precedingActivationIdentities.has(activationIdentity);
}
