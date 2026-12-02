export function createPlannedTurnState(window) {
    return {
        observation: { ...window.observation, history: { seenCardIds: [], knownCards: [], recent: [] } },
        actions: window.actions,
        ended: false,
        won: false,
        plannedPermanents: 0,
    };
}
