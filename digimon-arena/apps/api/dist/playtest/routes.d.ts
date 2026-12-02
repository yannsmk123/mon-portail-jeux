import { type PlaytestStudyFailure } from "@aegis/shared";
import type { Express, Request } from "express";
import type { AuthSession } from "../accounts/AccountStore.js";
import type { NewStudy, PlaytestStore } from "./PlaytestStore.js";
export type PlaytestRouteDeps = {
    app: Express;
    store: PlaytestStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export type NewStudyInput = Omit<NewStudy, "createdBy">;
export declare function installPlaytestRoutes({ app, store, session }: PlaytestRouteDeps): void;
export declare function validateStudy(body: unknown, now: number): NewStudyInput | {
    error: PlaytestStudyFailure;
};
//# sourceMappingURL=routes.d.ts.map