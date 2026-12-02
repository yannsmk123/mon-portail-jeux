import type { AccountStore } from "#api/accounts/AccountStore";
import type { Friend } from "@aegis/shared/friends/Friend";
import type { FriendRequest } from "@aegis/shared/friends/FriendRequest";
import { FriendshipError } from "@aegis/shared/friends/FriendshipError";
type Pair = {
    accountId: string;
    otherId: string;
};
type RequestFriendParams = {
    accountId: string;
    displayName?: string;
    matchId?: string;
};
type MutationResult = {
    accepted: boolean;
} | {
    error: FriendshipError;
};
export declare class FriendStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    list(accountId: string): Promise<Friend[]>;
    listRequests(accountId: string): Promise<FriendRequest[]>;
    request({ accountId, displayName, matchId }: RequestFriendParams): Promise<MutationResult>;
    accept(pair: Pair): Promise<MutationResult>;
    decline({ accountId, otherId }: Pair): Promise<void>;
    cancel({ accountId, otherId }: Pair): Promise<void>;
    remove({ accountId, otherId }: Pair): Promise<void>;
    private mutatePair;
}
export {};
//# sourceMappingURL=FriendStore.d.ts.map