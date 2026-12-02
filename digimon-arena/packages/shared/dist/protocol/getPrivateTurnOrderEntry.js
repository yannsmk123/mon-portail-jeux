import { PrivateTurnOrder } from "#shared/protocol/PrivateTurnOrder";
export function getPrivateTurnOrderEntry({ turnOrder, }) {
    return Object.values(PrivateTurnOrder).find((entry) => entry.value === turnOrder) ?? PrivateTurnOrder.RANDOM;
}
//# sourceMappingURL=getPrivateTurnOrderEntry.js.map