export declare const RollbackKind: {
    readonly ACTION: {
        readonly name: "ACTION";
        readonly value: "action";
    };
    readonly TURN: {
        readonly name: "TURN";
        readonly value: "turn";
    };
};
export type RollbackKind = (typeof RollbackKind)[keyof typeof RollbackKind]["value"];
export declare const ROLLBACK_CHANNEL = "rollback";
export declare const ROLLBACK_RESET_CHANNEL = "rollbackReset";
//# sourceMappingURL=RollbackKind.d.ts.map