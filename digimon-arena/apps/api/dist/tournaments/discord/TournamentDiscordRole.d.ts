export declare const TournamentDiscordRole: {
    readonly PARTICIPANT: {
        readonly name: "PARTICIPANT";
        readonly value: "participant";
        readonly placementRank: null;
    };
    readonly CHAMPION: {
        readonly name: "CHAMPION";
        readonly value: "champion";
        readonly placementRank: 1;
    };
    readonly TOP_FOUR: {
        readonly name: "TOP_FOUR";
        readonly value: "top_four";
        readonly placementRank: 2;
    };
    readonly TOP_EIGHT: {
        readonly name: "TOP_EIGHT";
        readonly value: "top_eight";
        readonly placementRank: 3;
    };
};
export type TournamentDiscordRole = (typeof TournamentDiscordRole)[keyof typeof TournamentDiscordRole]["value"];
//# sourceMappingURL=TournamentDiscordRole.d.ts.map