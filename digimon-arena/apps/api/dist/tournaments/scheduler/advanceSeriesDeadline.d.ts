import type { Queryable } from "#api/db/migrator";
export declare function advanceSeriesDeadline({ db, seriesId, dueAt, }: {
    db: Queryable;
    seriesId: string;
    dueAt: number;
}): Promise<void>;
//# sourceMappingURL=advanceSeriesDeadline.d.ts.map