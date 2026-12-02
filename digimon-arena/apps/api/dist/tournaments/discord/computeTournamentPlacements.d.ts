import type { Queryable } from "#api/db/migrator";
import { TournamentDiscordRole } from "#api/tournaments/discord/TournamentDiscordRole";
type PlacementRole = Exclude<TournamentDiscordRole, "participant">;
type Params = {
    db: Queryable;
    tournamentId: string;
    winnerParticipantId: string | null;
    standings: (tournamentId: string) => Promise<readonly {
        participantId: string;
    }[]>;
};
export declare function computeTournamentPlacements({ db, tournamentId, winnerParticipantId, standings, }: Params): Promise<Map<string, PlacementRole>>;
export {};
//# sourceMappingURL=computeTournamentPlacements.d.ts.map