export declare const RandomAlgorithm: {
    readonly MULBERRY32: {
        readonly name: "MULBERRY32";
        readonly value: "mulberry32";
    };
    readonly HMAC_SHA256: {
        readonly name: "HMAC_SHA256";
        readonly value: "hmac-sha256";
    };
};
export type RandomAlgorithm = (typeof RandomAlgorithm)[keyof typeof RandomAlgorithm]["value"];
//# sourceMappingURL=RandomAlgorithm.d.ts.map