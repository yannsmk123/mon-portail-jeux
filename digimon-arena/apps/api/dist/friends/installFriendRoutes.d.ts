import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { FriendStore } from "#api/friends/FriendStore";
type InstallFriendRoutesParams = {
    app: Express;
    store: FriendStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installFriendRoutes({ app, store, session }: InstallFriendRoutesParams): void;
export {};
//# sourceMappingURL=installFriendRoutes.d.ts.map