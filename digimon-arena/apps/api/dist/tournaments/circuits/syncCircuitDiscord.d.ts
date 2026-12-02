import type { AccountStore } from "#api/accounts/AccountStore";
import type { DiscordRestClient } from "#api/tournaments/discord/DiscordRestClient";
import type { TournamentDiscordConfig } from "#api/tournaments/discord/TournamentDiscordConfig";
type Params = {
    accounts: AccountStore;
    config: TournamentDiscordConfig;
    discord: DiscordRestClient;
    now: number;
};
export declare function syncCircuitDiscord({ accounts, config, discord, now }: Params): Promise<number>;
export {};
//# sourceMappingURL=syncCircuitDiscord.d.ts.map