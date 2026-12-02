export declare const RuntimeNumberValue: {
    readonly NAN: {
        readonly name: "NAN";
        readonly value: "nan";
    };
    readonly POSITIVE_INFINITY: {
        readonly name: "POSITIVE_INFINITY";
        readonly value: "positive-infinity";
    };
    readonly NEGATIVE_INFINITY: {
        readonly name: "NEGATIVE_INFINITY";
        readonly value: "negative-infinity";
    };
    readonly NEGATIVE_ZERO: {
        readonly name: "NEGATIVE_ZERO";
        readonly value: "negative-zero";
    };
};
export type RuntimeNumberValue = (typeof RuntimeNumberValue)[keyof typeof RuntimeNumberValue]["value"];
//# sourceMappingURL=RuntimeNumberValue.d.ts.map