export declare const REMAINING_AUDIT_SETS: readonly ["AD1", "EX3", "EX4", "P", "RB1", "ST1", "ST2", "ST3", "ST4", "ST5", "ST6", "ST7", "ST8", "ST9", "ST10", "ST12", "ST13", "ST14", "ST15", "ST16", "ST17", "ST18", "ST19", "ST20", "ST21", "ST22", "ST23", "ST24"];
type AuditSet = (typeof REMAINING_AUDIT_SETS)[number];
type RuntimeProof = {
    set: AuditSet;
    cardIds: readonly string[];
    testFile: string;
};
export declare function describeRemainingCollectionAuditContract({ runtimeProofs, }: {
    runtimeProofs: readonly RuntimeProof[];
}): void;
export {};
//# sourceMappingURL=collection-audit-contract.d.ts.map