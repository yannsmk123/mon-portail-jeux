import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { BlockStore } from "#api/blocks/BlockStore";
type InstallBlockRoutesParams = {
    app: Express;
    store: BlockStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
    resolveOpponent?: (roomId: string, accountId: string) => Promise<string | undefined>;
};
export declare function installBlockRoutes({ app, store, session, resolveOpponent }: InstallBlockRoutesParams): void;
export {};
//# sourceMappingURL=installBlockRoutes.d.ts.map