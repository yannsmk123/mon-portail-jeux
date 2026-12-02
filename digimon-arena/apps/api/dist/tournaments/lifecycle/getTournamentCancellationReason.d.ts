import type { TournamentCancellationReason } from "@aegis/shared/tournaments/TournamentCancellationReason";
import type { Queryable } from "#api/db/migrator";
type Params = {
    db: Queryable;
    tournamentId: string;
};
export declare function getTournamentCancellationReason({ db, tournamentId, }: Params): Promise<TournamentCancellationReason | null>;
export {};
//# sourceMappingURL=getTournamentCancellationReason.d.ts.map