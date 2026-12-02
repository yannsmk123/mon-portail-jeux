import type { Queryable } from "#api/db/migrator";
type ClearFriendRequestNotificationsParams = {
    db: Queryable;
    accountId: string;
    otherId: string;
};
export declare function clearFriendRequestNotifications({ db, accountId, otherId, }: ClearFriendRequestNotificationsParams): Promise<void>;
export {};
//# sourceMappingURL=clearFriendRequestNotifications.d.ts.map