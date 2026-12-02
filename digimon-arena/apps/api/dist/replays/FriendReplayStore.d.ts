import type { AccountStore } from "#api/accounts/AccountStore";
type SaveFriendReplayParams = {
    accountId: string;
    replayId: string;
    archive: Buffer;
};
export declare class FriendReplayStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    save({ accountId, replayId, archive }: SaveFriendReplayParams): Promise<boolean>;
    read(replayId: string): Promise<Buffer | undefined>;
}
export {};
//# sourceMappingURL=FriendReplayStore.d.ts.map