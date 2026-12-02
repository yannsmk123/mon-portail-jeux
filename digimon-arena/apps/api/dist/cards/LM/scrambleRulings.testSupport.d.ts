export interface ScrambleRulingSpec {
    cardId: string;
    name: string;
    qno: {
        requirements: string;
        burstOrDna: string;
        tamer: string;
        delayWithoutTarget?: string;
        delayMustReturn: string;
    };
    rookie: string;
    champion: string;
    ultimate: string;
    dna: {
        card: string;
        host: string;
        partner: string;
    };
    burst?: {
        card: string;
        host: string;
        tamer: string;
    };
    tamer: {
        card: string;
        onto: string;
    };
    smallInTrash: string;
    offColorInTrash: string;
}
export declare function describeScrambleRulings(spec: ScrambleRulingSpec): void;
//# sourceMappingURL=scrambleRulings.testSupport.d.ts.map