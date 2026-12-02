export declare const ConnectionDropOutcome: {
    readonly PENDING: {
        readonly name: "PENDING";
        readonly value: "pending";
    };
    readonly RECONNECTED: {
        readonly name: "RECONNECTED";
        readonly value: "reconnected";
    };
    readonly EXPIRED: {
        readonly name: "EXPIRED";
        readonly value: "expired";
    };
};
export type ConnectionDropOutcome = (typeof ConnectionDropOutcome)[keyof typeof ConnectionDropOutcome]["value"];
export type ResolvedConnectionDropOutcome = Exclude<ConnectionDropOutcome, typeof ConnectionDropOutcome.PENDING.value>;
//# sourceMappingURL=ConnectionDropOutcome.d.ts.map