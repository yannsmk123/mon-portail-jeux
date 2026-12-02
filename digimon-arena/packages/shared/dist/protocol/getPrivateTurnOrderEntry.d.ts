import { PrivateTurnOrder } from "#shared/protocol/PrivateTurnOrder";
type Params = {
    turnOrder: unknown;
};
export declare function getPrivateTurnOrderEntry({ turnOrder, }: Params): (typeof PrivateTurnOrder)[keyof typeof PrivateTurnOrder];
export {};
//# sourceMappingURL=getPrivateTurnOrderEntry.d.ts.map