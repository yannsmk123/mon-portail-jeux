export function sortLiveMatches(matches) {
    return [...matches].sort((first, second) => second.spectators - first.spectators || second.startedAt - first.startedAt);
}
//# sourceMappingURL=sortLiveMatches.js.map