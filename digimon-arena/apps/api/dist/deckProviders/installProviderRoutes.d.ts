import type { Express } from "express";
import type { ProviderClient } from "#api/deckProviders/ProviderClient";
type Params = {
    app: Express;
    client: Pick<ProviderClient, "get">;
};
export declare function installProviderRoutes({ app, client }: Params): void;
export {};
//# sourceMappingURL=installProviderRoutes.d.ts.map