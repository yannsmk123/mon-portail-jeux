import type { TournamentResultExport } from "@aegis/shared/tournaments/TournamentResultExport";
import type { Queryable } from "#api/db/migrator";
type Params = {
    db: Queryable;
    results: TournamentResultExport;
};
export declare function saveTournamentResultExport({ db, results }: Params): Promise<number>;
export {};
//# sourceMappingURL=saveTournamentResultExport.d.ts.map