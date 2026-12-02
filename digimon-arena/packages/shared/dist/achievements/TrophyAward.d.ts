export declare const TrophyAward: {
    readonly TOURNAMENT_CHAMPION: {
        readonly name: "TOURNAMENT_CHAMPION";
        readonly value: "tournament_champion";
        readonly sourceKind: "tournament";
        readonly tournamentPlacement: "champion";
        readonly tier: "gold";
    };
    readonly TOURNAMENT_TOP_FOUR: {
        readonly name: "TOURNAMENT_TOP_FOUR";
        readonly value: "tournament_top_four";
        readonly sourceKind: "tournament";
        readonly tournamentPlacement: "top_four";
        readonly tier: "silver";
    };
    readonly TOURNAMENT_TOP_EIGHT: {
        readonly name: "TOURNAMENT_TOP_EIGHT";
        readonly value: "tournament_top_eight";
        readonly sourceKind: "tournament";
        readonly tournamentPlacement: "top_eight";
        readonly tier: "bronze";
    };
    readonly CIRCUIT_CHAMPION: {
        readonly name: "CIRCUIT_CHAMPION";
        readonly value: "circuit_champion";
        readonly sourceKind: "tournament_circuit";
        readonly maxPosition: 1;
        readonly tier: "rainbow";
    };
    readonly CIRCUIT_TOP_FOUR: {
        readonly name: "CIRCUIT_TOP_FOUR";
        readonly value: "circuit_top_four";
        readonly sourceKind: "tournament_circuit";
        readonly maxPosition: 4;
        readonly tier: "gold";
    };
    readonly CIRCUIT_TOP_EIGHT: {
        readonly name: "CIRCUIT_TOP_EIGHT";
        readonly value: "circuit_top_eight";
        readonly sourceKind: "tournament_circuit";
        readonly maxPosition: 8;
        readonly tier: "silver";
    };
};
export type TrophyAward = (typeof TrophyAward)[keyof typeof TrophyAward]["value"];
//# sourceMappingURL=TrophyAward.d.ts.map