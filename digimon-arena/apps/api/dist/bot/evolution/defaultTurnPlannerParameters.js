export const defaultTurnPlannerParameters = Object.freeze({
    depth: 3,
    beam: 6,
    weights: Object.freeze({
        memoryGiven: -0.5,
        opponentSecurity: 0,
        ownHand: 0,
        ownBoardDp: 0.3,
        ownBoardLevels: 0,
        opponentBoardDp: -0.3,
        win: 20,
    }),
});
