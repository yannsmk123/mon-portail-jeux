import type { PoolClient } from "pg";
import type { GameRecord, SeriesRecord } from "#api/tournaments/series/SeriesStore";
type Params = {
    db: PoolClient;
    game: GameRecord;
    series: SeriesRecord;
    result: string;
    finishedAt: number;
};
export declare function recordTournamentGameFacts({ db, game, series, result, finishedAt }: Params): Promise<void>;
export {};
//# sourceMappingURL=recordTournamentGameFacts.d.ts.map