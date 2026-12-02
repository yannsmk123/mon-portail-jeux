export declare const MatchQueue: {
    readonly CASUAL: {
        readonly name: "CASUAL";
        readonly value: "casual";
        readonly splitsByMatchSettings: true;
    };
    readonly UNLIMITED: {
        readonly name: "UNLIMITED";
        readonly value: "unlimited";
        readonly splitsByMatchSettings: true;
    };
    readonly BETA: {
        readonly name: "BETA";
        readonly value: "beta";
        readonly splitsByMatchSettings: true;
    };
    readonly MANUAL: {
        readonly name: "MANUAL";
        readonly value: "manual";
        readonly splitsByMatchSettings: false;
    };
    readonly RANKED: {
        readonly name: "RANKED";
        readonly value: "ranked";
        readonly splitsByMatchSettings: false;
    };
};
export type MatchQueue = (typeof MatchQueue)[keyof typeof MatchQueue]["value"];
//# sourceMappingURL=MatchQueue.d.ts.map