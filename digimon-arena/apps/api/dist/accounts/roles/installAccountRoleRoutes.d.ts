import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { AccountRoleStore } from "#api/accounts/roles/AccountRoleStore";
type AccountRoleRouteDeps = {
    app: Express;
    store: AccountRoleStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installAccountRoleRoutes({ app, store, session }: AccountRoleRouteDeps): void;
export {};
//# sourceMappingURL=installAccountRoleRoutes.d.ts.map