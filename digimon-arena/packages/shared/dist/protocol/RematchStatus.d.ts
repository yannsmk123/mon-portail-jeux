export declare const RematchStatus: {
    readonly NONE: {
        readonly name: "NONE";
        readonly value: "";
    };
    readonly OPEN: {
        readonly name: "OPEN";
        readonly value: "open";
    };
    readonly OFFERED: {
        readonly name: "OFFERED";
        readonly value: "offered";
    };
    readonly ACCEPTED: {
        readonly name: "ACCEPTED";
        readonly value: "accepted";
    };
    readonly DECLINED: {
        readonly name: "DECLINED";
        readonly value: "declined";
    };
    readonly CLOSED: {
        readonly name: "CLOSED";
        readonly value: "closed";
    };
};
export type RematchStatus = (typeof RematchStatus)[keyof typeof RematchStatus]["value"];
export declare const REMATCH_BEST_OF = 3;
//# sourceMappingURL=RematchStatus.d.ts.map