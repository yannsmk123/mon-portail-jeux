import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "#api/accounts/AccountStore";
import type { SeriesStore } from "#api/tournaments/series/SeriesStore";
type Params = {
    app: Express;
    accounts: AccountStore;
    series: SeriesStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installTournamentSpectatorRoutes({ app, accounts, series, session }: Params): void;
export {};
//# sourceMappingURL=installTournamentSpectatorRoutes.d.ts.map