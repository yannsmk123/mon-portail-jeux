export declare const DecisionBasis: {
    readonly SCORED: {
        readonly name: "SCORED";
        readonly value: "scored";
        readonly isFixedDefault: false;
    };
    readonly FORCED: {
        readonly name: "FORCED";
        readonly value: "forced";
        readonly isFixedDefault: false;
    };
    readonly RULE: {
        readonly name: "RULE";
        readonly value: "rule";
        readonly isFixedDefault: false;
    };
    readonly FREE_EFFECT: {
        readonly name: "FREE_EFFECT";
        readonly value: "freeEffect";
        readonly isFixedDefault: false;
    };
    readonly PROTECTION: {
        readonly name: "PROTECTION";
        readonly value: "protection";
        readonly isFixedDefault: false;
    };
    readonly UNSCORED_OPTIONAL: {
        readonly name: "UNSCORED_OPTIONAL";
        readonly value: "unscoredOptional";
        readonly isFixedDefault: true;
    };
    readonly UNSCORED_SELECTION: {
        readonly name: "UNSCORED_SELECTION";
        readonly value: "unscoredSelection";
        readonly isFixedDefault: true;
    };
    readonly UNSCORED_CHOICE: {
        readonly name: "UNSCORED_CHOICE";
        readonly value: "unscoredChoice";
        readonly isFixedDefault: true;
    };
    readonly TIE_BY_ORDER: {
        readonly name: "TIE_BY_ORDER";
        readonly value: "tieByOrder";
        readonly isFixedDefault: true;
    };
};
export type DecisionBasis = (typeof DecisionBasis)[keyof typeof DecisionBasis]["value"];
//# sourceMappingURL=DecisionBasis.d.ts.map