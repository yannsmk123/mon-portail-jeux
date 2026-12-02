import type { TournamentResultExport } from "@aegis/shared/tournaments/TournamentResultExport";
import type { Queryable } from "#api/db/migrator";
type Params = {
    db: Queryable;
    tournamentId: string;
    standings: (tournamentId: string) => Promise<readonly {
        participantId: string;
    }[]>;
    now: number;
};
export declare function buildTournamentResultExport({ db, tournamentId, standings, now, }: Params): Promise<TournamentResultExport | null>;
export {};
//# sourceMappingURL=buildTournamentResultExport.d.ts.map