export declare const MatchupGameResult: {
    readonly WIN: {
        readonly name: "WIN";
        readonly value: "win";
        readonly points: 1;
    };
    readonly LOSS: {
        readonly name: "LOSS";
        readonly value: "loss";
        readonly points: 0;
    };
    readonly DRAW: {
        readonly name: "DRAW";
        readonly value: "draw";
        readonly points: 0.5;
    };
};
export type MatchupGameResult = (typeof MatchupGameResult)[keyof typeof MatchupGameResult]["value"];
//# sourceMappingURL=MatchupGameResult.d.ts.map