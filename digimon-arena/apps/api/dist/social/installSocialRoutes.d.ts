import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "#api/accounts/AccountStore";
type InstallSocialRoutesParams = {
    app: Express;
    accounts: AccountStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installSocialRoutes({ app, accounts, session }: InstallSocialRoutesParams): void;
export {};
//# sourceMappingURL=installSocialRoutes.d.ts.map