import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { FeedbackStore } from "#api/bugs/FeedbackStore";
export type FeedbackTriageRouteDeps = {
    app: Express;
    store: FeedbackStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
/** Admin triage of every report, and each reporter's view of their own with a one-time reopen. */
export declare function installFeedbackTriageRoutes({ app, store, session }: FeedbackTriageRouteDeps): void;
//# sourceMappingURL=triageRoutes.d.ts.map