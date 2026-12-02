import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "#api/accounts/AccountStore";
import type { ReplayLibrary } from "#api/replays/ReplayLibrary";
type InstallFriendDetailRoutesParams = {
    app: Express;
    accounts: AccountStore;
    replays: ReplayLibrary;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installFriendDetailRoutes({ app, accounts, replays, session }: InstallFriendDetailRoutesParams): void;
export {};
//# sourceMappingURL=installFriendDetailRoutes.d.ts.map