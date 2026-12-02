import { ConnectionErrorCode } from "@aegis/shared/protocol/ConnectionErrorCode";
import { AccountRoomClaim } from "#api/ranked/AccountRoomClaim";
type Params = {
    claim: AccountRoomClaim;
};
export declare function getAccountRoomClaimRefusal({ claim }: Params): ConnectionErrorCode | undefined;
export {};
//# sourceMappingURL=getAccountRoomClaimRefusal.d.ts.map