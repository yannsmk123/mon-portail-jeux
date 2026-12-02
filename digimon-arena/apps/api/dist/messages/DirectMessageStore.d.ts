import type { AccountStore } from "#api/accounts/AccountStore";
import type { DirectMessage } from "@aegis/shared/messages/DirectMessage";
import type { ConversationSummary } from "@aegis/shared/messages/ConversationSummary";
type PairParams = {
    accountId: string;
    friendId: string;
};
type SendParams = PairParams & {
    body: string;
};
type ListParams = PairParams & {
    before?: number;
};
type ReportParams = {
    accountId: string;
    messageId: string;
};
export declare class DirectMessageStore {
    private readonly accounts;
    private readonly now;
    constructor(accounts: AccountStore, now?: () => number);
    send({ accountId, friendId, body }: SendParams): Promise<DirectMessage | undefined>;
    list({ accountId, friendId, before }: ListParams): Promise<DirectMessage[] | undefined>;
    markRead({ accountId, friendId }: PairParams): Promise<number | undefined>;
    conversations(accountId: string): Promise<ConversationSummary[]>;
    report({ accountId, messageId }: ReportParams): Promise<number | undefined>;
    cleanup(): Promise<void>;
}
export {};
//# sourceMappingURL=DirectMessageStore.d.ts.map