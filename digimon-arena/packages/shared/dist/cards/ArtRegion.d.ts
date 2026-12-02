export declare const ArtRegion: {
    readonly JAPANESE: {
        readonly name: "JAPANESE";
        readonly value: "ja";
        readonly suffix: "-J";
        readonly badge: "JP";
    };
    readonly KOREAN: {
        readonly name: "KOREAN";
        readonly value: "ko";
        readonly suffix: "-K";
        readonly badge: "KR";
    };
    readonly CHINESE: {
        readonly name: "CHINESE";
        readonly value: "zh";
        readonly suffix: "-C";
        readonly badge: "CN";
    };
};
export type ArtRegion = (typeof ArtRegion)[keyof typeof ArtRegion]["value"];
export type ArtRegionEntry = (typeof ArtRegion)[keyof typeof ArtRegion];
//# sourceMappingURL=ArtRegion.d.ts.map