import type { AccountStore } from "#api/accounts/AccountStore";
import type { DiscordRestClient } from "#api/tournaments/discord/DiscordRestClient";
import type { TournamentDiscordContext } from "#api/tournaments/discord/TournamentDiscordContext";
type Params = {
    accounts: AccountStore;
    standings: TournamentDiscordContext["standings"];
    env?: NodeJS.ProcessEnv;
    discord?: DiscordRestClient;
    intervalMs?: number;
};
export declare function createTournamentDiscordSweep({ accounts, standings, env, discord, intervalMs, }: Params): (now: number) => Promise<number>;
export {};
//# sourceMappingURL=createTournamentDiscordSweep.d.ts.map