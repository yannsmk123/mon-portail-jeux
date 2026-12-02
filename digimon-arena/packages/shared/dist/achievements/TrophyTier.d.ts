export declare const TrophyTier: {
    readonly BRONZE: {
        readonly name: "BRONZE";
        readonly value: "bronze";
        readonly rank: 1;
    };
    readonly SILVER: {
        readonly name: "SILVER";
        readonly value: "silver";
        readonly rank: 2;
    };
    readonly GOLD: {
        readonly name: "GOLD";
        readonly value: "gold";
        readonly rank: 3;
    };
    readonly RAINBOW: {
        readonly name: "RAINBOW";
        readonly value: "rainbow";
        readonly rank: 4;
    };
};
export type TrophyTier = (typeof TrophyTier)[keyof typeof TrophyTier]["value"];
//# sourceMappingURL=TrophyTier.d.ts.map