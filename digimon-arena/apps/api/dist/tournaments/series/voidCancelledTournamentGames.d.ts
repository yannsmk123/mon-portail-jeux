import type { PoolClient } from "pg";
export declare function voidCancelledTournamentGames({ client, tournamentId, now, }: {
    client: PoolClient;
    tournamentId: string;
    now: number;
}): Promise<string[]>;
//# sourceMappingURL=voidCancelledTournamentGames.d.ts.map