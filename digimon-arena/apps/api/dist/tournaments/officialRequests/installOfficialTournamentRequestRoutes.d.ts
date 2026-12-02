import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { OfficialTournamentRequestStore } from "#api/tournaments/officialRequests/OfficialTournamentRequestStore";
type OfficialTournamentRequestRouteDeps = {
    app: Express;
    store: OfficialTournamentRequestStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installOfficialTournamentRequestRoutes({ app, store, session, }: OfficialTournamentRequestRouteDeps): void;
export {};
//# sourceMappingURL=installOfficialTournamentRequestRoutes.d.ts.map