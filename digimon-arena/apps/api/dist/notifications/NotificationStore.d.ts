import type { NotificationBody, NotificationPage } from "@aegis/shared";
import type { AccountStore } from "../accounts/AccountStore.js";
import type { Queryable } from "../db/migrator.js";
export declare const MAX_MARK_READ_IDS = 100;
export type NewNotification = {
    accountId: string;
    subject: string;
    at: number;
} & NotificationBody;
/**
 * Records a notification on the caller's connection, so it commits or rolls back with the change
 * it announces. Read notifications past the retention window are pruned on the way.
 */
export declare function notify(db: Queryable, notification: NewNotification): Promise<void>;
export declare class NotificationStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    list(accountId: string, before?: number): Promise<NotificationPage>;
    unreadCount(accountId: string): Promise<number>;
    /** Marks the account's own notifications read; ids that belong to someone else are ignored. */
    markRead(accountId: string, ids: readonly number[] | "all", at?: number): Promise<number>;
}
//# sourceMappingURL=NotificationStore.d.ts.map