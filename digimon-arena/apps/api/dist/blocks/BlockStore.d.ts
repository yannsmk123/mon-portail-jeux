import type { AccountStore } from "#api/accounts/AccountStore";
import type { Friend } from "@aegis/shared/friends/Friend";
import { FriendshipError } from "@aegis/shared/friends/FriendshipError";
type BlockPair = {
    accountId: string;
    otherId: string;
};
export declare class BlockStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    list(accountId: string): Promise<Friend[]>;
    block({ accountId, otherId }: BlockPair): Promise<{
        error: FriendshipError;
    } | {
        blocked: true;
    }>;
    unblock({ accountId, otherId }: BlockPair): Promise<void>;
}
export {};
//# sourceMappingURL=BlockStore.d.ts.map