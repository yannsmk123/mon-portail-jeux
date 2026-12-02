import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { RoadmapStore } from "#api/roadmap/RoadmapStore";
type RoadmapRouteDeps = {
    app: Express;
    store: RoadmapStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installRoadmapRoutes({ app, store, session }: RoadmapRouteDeps): void;
export {};
//# sourceMappingURL=installRoadmapRoutes.d.ts.map