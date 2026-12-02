import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { StoryProgressStore } from "#api/story/StoryProgressStore";
type Params = {
    app: Express;
    store: StoryProgressStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installStoryRoutes({ app, store, session }: Params): void;
export {};
//# sourceMappingURL=installStoryRoutes.d.ts.map