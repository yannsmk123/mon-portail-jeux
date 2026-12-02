const SEARCH_LEAF_REASONS = new Set([
    "rolloutCutoff",
    "security",
    "deckOut",
    "effect",
]);
export function isSearchLeaf({ valid, reason }) {
    return valid && SEARCH_LEAF_REASONS.has(reason);
}
