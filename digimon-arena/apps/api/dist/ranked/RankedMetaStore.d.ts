import type { AccountStore } from "#api/accounts/AccountStore";
import type { RankedDeckStats } from "@aegis/shared/ranked/RankedDeckStats";
type Params = {
    format: string;
    region?: string;
    seasonId: number;
};
export declare class RankedMetaStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    getDeckStats({ format, region, seasonId }: Params): Promise<RankedDeckStats[]>;
}
export {};
//# sourceMappingURL=RankedMetaStore.d.ts.map