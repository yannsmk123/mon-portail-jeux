export declare const BoxHit: {
    readonly RARE: {
        readonly name: "RARE";
        readonly value: "R";
    };
    readonly SUPER_RARE: {
        readonly name: "SUPER_RARE";
        readonly value: "SR";
    };
    readonly ULTRA_RARE: {
        readonly name: "ULTRA_RARE";
        readonly value: "UR";
    };
    readonly SECRET_RARE: {
        readonly name: "SECRET_RARE";
        readonly value: "SEC";
    };
    readonly ALTERNATE_ART: {
        readonly name: "ALTERNATE_ART";
        readonly value: "AA";
    };
};
export type BoxHit = (typeof BoxHit)[keyof typeof BoxHit]["value"];
//# sourceMappingURL=BoxHit.d.ts.map