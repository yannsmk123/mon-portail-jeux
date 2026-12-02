import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "#api/accounts/AccountStore";
import { RankedStore } from "#api/ranked/RankedStore";
import { RankedReportStore } from "#api/ranked/RankedReportStore";
import type { ReplayCapturer } from "#api/bugs/replayCapture";
type Params = {
    app: Express;
    accounts: AccountStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
    queue?: RankedStore;
    reports?: RankedReportStore;
    replayCapture?: ReplayCapturer;
};
export declare function installRankedRoutes({ app, accounts, session, queue, reports, replayCapture, }: Params): void;
export {};
//# sourceMappingURL=installRankedRoutes.d.ts.map