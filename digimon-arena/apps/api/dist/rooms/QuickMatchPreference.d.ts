import type { Presence } from "colyseus";
type Params = {
    presence: Pick<Presence, "get" | "setex">;
};
export declare class QuickMatchPreference {
    private readonly params;
    constructor(params: Params);
    recordOpponents(accountIds: readonly [string, string]): Promise<void>;
    isRecentOpponent(accountId: string, opponentId: string): Promise<boolean>;
}
export {};
//# sourceMappingURL=QuickMatchPreference.d.ts.map