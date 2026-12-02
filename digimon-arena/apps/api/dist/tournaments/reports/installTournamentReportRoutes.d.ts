import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "#api/accounts/AccountStore";
import type { TournamentReportStore } from "#api/tournaments/reports/TournamentReportStore";
type TournamentReportRouteDeps = {
    app: Express;
    accounts: AccountStore;
    store: TournamentReportStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installTournamentReportRoutes({ app, accounts, store, session }: TournamentReportRouteDeps): void;
export {};
//# sourceMappingURL=installTournamentReportRoutes.d.ts.map