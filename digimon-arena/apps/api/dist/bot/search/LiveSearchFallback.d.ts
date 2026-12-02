export declare const LiveSearchFallback: {
    readonly DEADLINE: {
        readonly name: "DEADLINE";
        readonly value: "deadline";
    };
    readonly CAPACITY: {
        readonly name: "CAPACITY";
        readonly value: "capacity";
    };
    readonly ERROR: {
        readonly name: "ERROR";
        readonly value: "error";
    };
};
export type LiveSearchFallback = (typeof LiveSearchFallback)[keyof typeof LiveSearchFallback]["value"];
export type LiveSearchFallbackCounts = Record<LiveSearchFallback, number>;
//# sourceMappingURL=LiveSearchFallback.d.ts.map