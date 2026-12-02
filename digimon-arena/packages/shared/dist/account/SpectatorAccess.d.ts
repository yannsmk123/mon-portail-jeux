export declare const SpectatorAccess: {
    readonly EVERYONE: {
        readonly name: "EVERYONE";
        readonly value: "everyone";
    };
    readonly FRIENDS: {
        readonly name: "FRIENDS";
        readonly value: "friends";
    };
    readonly NOBODY: {
        readonly name: "NOBODY";
        readonly value: "nobody";
    };
};
export type SpectatorAccess = (typeof SpectatorAccess)[keyof typeof SpectatorAccess]["value"];
//# sourceMappingURL=SpectatorAccess.d.ts.map