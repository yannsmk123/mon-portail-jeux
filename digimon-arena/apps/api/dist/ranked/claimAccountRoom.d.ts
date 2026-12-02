import type { AccountStore } from "#api/accounts/AccountStore";
import { AccountRoomClaim } from "#api/ranked/AccountRoomClaim";
type Params = {
    accounts: AccountStore;
    accountId: string;
    roomId: string;
    rankedPairId?: string;
};
export declare function claimAccountRoom({ accounts, accountId, roomId, rankedPairId, }: Params): Promise<AccountRoomClaim>;
export {};
//# sourceMappingURL=claimAccountRoom.d.ts.map