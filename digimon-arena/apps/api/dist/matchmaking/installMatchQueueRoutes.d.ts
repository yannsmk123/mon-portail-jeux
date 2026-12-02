import type { Express } from "express";
import type { RankedSearcherCount } from "#api/ranked/countRankedSearchers";
type Params = {
    app: Express;
    countRankedSearchers?: () => Promise<RankedSearcherCount[]>;
    now?: () => number;
};
export declare function installMatchQueueRoutes({ app, countRankedSearchers, now }: Params): void;
export {};
//# sourceMappingURL=installMatchQueueRoutes.d.ts.map