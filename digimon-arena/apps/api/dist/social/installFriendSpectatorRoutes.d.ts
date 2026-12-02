import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "#api/accounts/AccountStore";
type InstallFriendSpectatorRoutesParams = {
    app: Express;
    accounts: AccountStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installFriendSpectatorRoutes({ app, accounts, session }: InstallFriendSpectatorRoutesParams): void;
export {};
//# sourceMappingURL=installFriendSpectatorRoutes.d.ts.map