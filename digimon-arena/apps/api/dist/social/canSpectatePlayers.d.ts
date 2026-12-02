import type { AccountStore } from "#api/accounts/AccountStore";
type CanSpectatePlayersParams = {
    accounts: AccountStore;
    ownerIds: readonly (string | undefined)[];
    viewerId?: string;
};
export declare function canSpectatePlayers({ accounts, ownerIds, viewerId }: CanSpectatePlayersParams): Promise<boolean>;
export {};
//# sourceMappingURL=canSpectatePlayers.d.ts.map