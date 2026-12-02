export declare const GuestApproval: {
    readonly NOT_REQUIRED: {
        readonly name: "NOT_REQUIRED";
        readonly value: "";
        readonly blocksMatchStart: false;
        readonly holdsMatchBoard: false;
    };
    readonly AWAITING_GUEST: {
        readonly name: "AWAITING_GUEST";
        readonly value: "awaitingGuest";
        readonly blocksMatchStart: false;
        readonly holdsMatchBoard: true;
    };
    readonly PENDING: {
        readonly name: "PENDING";
        readonly value: "pending";
        readonly blocksMatchStart: true;
        readonly holdsMatchBoard: true;
    };
    readonly APPROVED: {
        readonly name: "APPROVED";
        readonly value: "approved";
        readonly blocksMatchStart: false;
        readonly holdsMatchBoard: false;
    };
};
export type GuestApproval = (typeof GuestApproval)[keyof typeof GuestApproval]["value"];
//# sourceMappingURL=GuestApproval.d.ts.map