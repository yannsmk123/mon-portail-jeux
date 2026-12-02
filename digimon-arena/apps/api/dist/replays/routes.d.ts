import type { Express, Request } from "express";
import type { AuthSession } from "../accounts/AccountStore.js";
import { type ReplayLibrary } from "./ReplayLibrary.js";
export declare function installReplayRoutes({ app, library, session, }: {
    app: Express;
    library: ReplayLibrary;
    session: (req: Request) => Promise<AuthSession | undefined>;
}): void;
//# sourceMappingURL=routes.d.ts.map