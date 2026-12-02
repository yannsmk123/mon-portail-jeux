import type { Express, Request } from "express";
import type { AuthSession, AccountStore } from "#api/accounts/AccountStore";
type InstallDirectMessageRoutesParams = {
    app: Express;
    accounts: AccountStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installDirectMessageRoutes({ app, accounts, session }: InstallDirectMessageRoutesParams): void;
export {};
//# sourceMappingURL=installDirectMessageRoutes.d.ts.map