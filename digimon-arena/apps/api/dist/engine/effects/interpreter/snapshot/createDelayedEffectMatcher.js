export function createDelayedEffectMatcher() {
    return (context) => !context.source.isOwnersTurn();
}
