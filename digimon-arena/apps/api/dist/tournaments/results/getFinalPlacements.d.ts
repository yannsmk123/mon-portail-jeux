type BracketMatch = {
    round: number;
    winnerParticipantId: string | null;
    participantIds: readonly string[];
};
type Bracket = {
    finalRound: number;
    matches: readonly BracketMatch[];
};
type UnrankedParticipant = {
    participantId: string;
    matchPoints: number;
};
type Params = {
    championParticipantId: string | null;
    bracket: Bracket | null;
    swissOrder: readonly string[];
    unranked: readonly UnrankedParticipant[];
};
export declare function getFinalPlacements({ championParticipantId, bracket, swissOrder, unranked, }: Params): Map<string, number>;
export {};
//# sourceMappingURL=getFinalPlacements.d.ts.map