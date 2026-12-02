export declare const PackRarity: {
    readonly COMMON: {
        readonly name: "COMMON";
        readonly value: "C";
        readonly fallback: undefined;
        readonly glowColor: undefined;
        readonly label: "Common";
    };
    readonly UNCOMMON: {
        readonly name: "UNCOMMON";
        readonly value: "U";
        readonly fallback: "C";
        readonly glowColor: undefined;
        readonly label: "Uncommon";
    };
    readonly RARE: {
        readonly name: "RARE";
        readonly value: "R";
        readonly fallback: "U";
        readonly glowColor: "#4aa8ff";
        readonly label: "Rare";
    };
    readonly SUPER_RARE: {
        readonly name: "SUPER_RARE";
        readonly value: "SR";
        readonly fallback: "R";
        readonly glowColor: "#ffc94a";
        readonly label: "Super Rare";
    };
    readonly ULTRA_RARE: {
        readonly name: "ULTRA_RARE";
        readonly value: "UR";
        readonly fallback: "SR";
        readonly glowColor: "#ff8a3d";
        readonly label: "Ultimate Rare";
    };
    readonly SECRET_RARE: {
        readonly name: "SECRET_RARE";
        readonly value: "SEC";
        readonly fallback: "SR";
        readonly glowColor: "#ff4fd8";
        readonly label: "Secret Rare";
    };
};
export type PackRarity = (typeof PackRarity)[keyof typeof PackRarity]["value"];
//# sourceMappingURL=PackRarity.d.ts.map