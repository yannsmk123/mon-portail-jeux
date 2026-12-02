import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { ReplayAnnotationStore } from "#api/replays/annotations/ReplayAnnotationStore";
type Params = {
    app: Express;
    store: ReplayAnnotationStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installReplayAnnotationRoutes({ app, store, session }: Params): void;
export {};
//# sourceMappingURL=installReplayAnnotationRoutes.d.ts.map