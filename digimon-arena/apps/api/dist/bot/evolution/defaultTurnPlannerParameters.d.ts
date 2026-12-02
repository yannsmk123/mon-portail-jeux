export interface TurnPlannerWeights {
    memoryGiven: number;
    opponentSecurity: number;
    ownHand: number;
    ownBoardDp: number;
    ownBoardLevels: number;
    opponentBoardDp: number;
    win: number;
}
export interface TurnPlannerParameters {
    depth: number;
    beam: number;
    weights: TurnPlannerWeights;
}
export declare const defaultTurnPlannerParameters: TurnPlannerParameters;
//# sourceMappingURL=defaultTurnPlannerParameters.d.ts.map