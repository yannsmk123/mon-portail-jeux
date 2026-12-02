import type { Queryable } from "#api/db/migrator";
import type { TournamentDiscordContext } from "#api/tournaments/discord/TournamentDiscordContext";
type Params = {
    db: Queryable;
    tournamentId: string;
    standings: TournamentDiscordContext["standings"];
    now: number;
};
export declare function grantTournamentTrophies({ db, tournamentId, standings, now }: Params): Promise<number>;
export {};
//# sourceMappingURL=grantTournamentTrophies.d.ts.map