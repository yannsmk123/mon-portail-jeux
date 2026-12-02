export declare const PrivateTurnOrder: {
    readonly RANDOM: {
        readonly name: "RANDOM";
        readonly value: "random";
        readonly firstSeat: undefined;
    };
    readonly HOST_FIRST: {
        readonly name: "HOST_FIRST";
        readonly value: "hostFirst";
        readonly firstSeat: 0;
    };
    readonly HOST_SECOND: {
        readonly name: "HOST_SECOND";
        readonly value: "hostSecond";
        readonly firstSeat: 1;
    };
};
export type PrivateTurnOrder = (typeof PrivateTurnOrder)[keyof typeof PrivateTurnOrder]["value"];
//# sourceMappingURL=PrivateTurnOrder.d.ts.map