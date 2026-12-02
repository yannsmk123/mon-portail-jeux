export interface BondRulingSpec {
    cardId: string;
    name: string;
    rookie: string;
    scramble: string;
    training: string;
    qno: {
        requirement: string;
        blast: string;
        blastAfterSecurityLoss: string;
        delay: string;
    };
}
export declare function describeBondRulings(spec: BondRulingSpec): void;
//# sourceMappingURL=bondRulings.testSupport.d.ts.map