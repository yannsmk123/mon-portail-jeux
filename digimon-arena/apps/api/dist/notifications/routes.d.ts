import type { Express, Request } from "express";
import type { AuthSession } from "../accounts/AccountStore.js";
import { type NotificationStore } from "./NotificationStore.js";
export type NotificationRouteDeps = {
    app: Express;
    store: NotificationStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
/**
 * The signed-in player's inbox. Clients poll `unread-count`, so it stays a single indexed count
 * and never returns the notifications themselves.
 */
export declare function installNotificationRoutes({ app, store, session }: NotificationRouteDeps): void;
//# sourceMappingURL=routes.d.ts.map