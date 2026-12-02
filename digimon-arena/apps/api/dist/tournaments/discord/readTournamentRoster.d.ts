import type { Queryable } from "#api/db/migrator";
import type { DiscordPlayer } from "#api/tournaments/discord/DiscordPlayer";
export type TournamentRosterEntry = DiscordPlayer & {
    accountId: string | null;
};
export declare function readTournamentRoster(db: Queryable, tournamentId: string): Promise<Map<string, TournamentRosterEntry>>;
//# sourceMappingURL=readTournamentRoster.d.ts.map