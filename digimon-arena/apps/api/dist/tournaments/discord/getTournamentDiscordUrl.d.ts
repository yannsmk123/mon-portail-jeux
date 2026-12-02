import type { Queryable } from "#api/db/migrator";
type Params = {
    db: Queryable;
    tournamentId: string;
    guildId?: string;
};
export declare function getTournamentDiscordUrl({ db, tournamentId, guildId }: Params): Promise<string | null>;
export {};
//# sourceMappingURL=getTournamentDiscordUrl.d.ts.map