export declare const DeckStatsWindow: {
    readonly LAST_100: {
        readonly name: "LAST_100";
        readonly value: "last100";
        readonly matchLimit: 100;
    };
    readonly ALL: {
        readonly name: "ALL";
        readonly value: "all";
        readonly matchLimit: undefined;
    };
};
export type DeckStatsWindow = (typeof DeckStatsWindow)[keyof typeof DeckStatsWindow]["value"];
//# sourceMappingURL=DeckStatsWindow.d.ts.map