export declare const StoryDifficulty: {
    readonly INTRO: {
        readonly name: "INTRO";
        readonly value: "intro";
        readonly playerSecurity: 5;
        readonly opponentSecurity: 5;
        readonly opponentLevel: null;
        readonly botDifficulty: "casual";
        readonly botStyle: null;
    };
    readonly CHALLENGE: {
        readonly name: "CHALLENGE";
        readonly value: "challenge";
        readonly playerSecurity: 5;
        readonly opponentSecurity: 5;
        readonly opponentLevel: 3;
        readonly botDifficulty: "standard";
        readonly botStyle: null;
    };
    readonly ELITE: {
        readonly name: "ELITE";
        readonly value: "elite";
        readonly playerSecurity: 5;
        readonly opponentSecurity: 5;
        readonly opponentLevel: 4;
        readonly botDifficulty: "standard";
        readonly botStyle: null;
    };
    readonly BOSS: {
        readonly name: "BOSS";
        readonly value: "boss";
        readonly playerSecurity: 4;
        readonly opponentSecurity: 6;
        readonly opponentLevel: 5;
        readonly botDifficulty: "standard";
        readonly botStyle: "aggressive";
    };
};
export type StoryDifficulty = (typeof StoryDifficulty)[keyof typeof StoryDifficulty]["value"];
export type StoryDifficultyEntry = (typeof StoryDifficulty)[keyof typeof StoryDifficulty];
//# sourceMappingURL=StoryDifficulty.d.ts.map