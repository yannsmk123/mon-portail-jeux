export declare const GameMode: {
    readonly AUTOMATIC: {
        readonly name: "AUTOMATIC";
        readonly value: "automatic";
    };
    readonly MANUAL: {
        readonly name: "MANUAL";
        readonly value: "manual";
    };
};
export type GameMode = (typeof GameMode)[keyof typeof GameMode]["value"];
//# sourceMappingURL=GameMode.d.ts.map