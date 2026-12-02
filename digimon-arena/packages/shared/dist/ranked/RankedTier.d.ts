export declare const RankedTier: {
    readonly BRONZE: {
        readonly name: "BRONZE";
        readonly value: "bronze";
        readonly minimum: 0;
    };
    readonly SILVER: {
        readonly name: "SILVER";
        readonly value: "silver";
        readonly minimum: 1000;
    };
    readonly GOLD: {
        readonly name: "GOLD";
        readonly value: "gold";
        readonly minimum: 1200;
    };
    readonly PLATINUM: {
        readonly name: "PLATINUM";
        readonly value: "platinum";
        readonly minimum: 1400;
    };
    readonly DIAMOND: {
        readonly name: "DIAMOND";
        readonly value: "diamond";
        readonly minimum: 1600;
    };
};
export type RankedTier = (typeof RankedTier)[keyof typeof RankedTier]["value"];
//# sourceMappingURL=RankedTier.d.ts.map