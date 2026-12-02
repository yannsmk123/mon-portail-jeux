import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "#api/accounts/AccountStore";
type Params = {
    app: Express;
    accounts: AccountStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installTournamentResultRoutes({ app, accounts, session }: Params): void;
export {};
//# sourceMappingURL=installTournamentResultRoutes.d.ts.map