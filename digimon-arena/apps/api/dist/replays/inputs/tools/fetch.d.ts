import type { ReplayRecord } from "../types.js";
/** The one `pg` method `fetch` uses, so a test can pass an in-memory pool. */
export interface Queryable {
    query(text: string, values: unknown[]): Promise<{
        rows: Record<string, unknown>[];
    }>;
}
export interface FetchedReplay {
    record: ReplayRecord;
    /** A note for the user when the stored row disagrees with itself. */
    warning?: string;
}
/**
 * Read the replay saved with bug report `reportId` from `feedback_report_replays`.
 *
 * Read-only: it runs no migrations, so pointing it at production cannot change the schema. Rows
 * saved before `notBefore` (the retention window) are treated as gone, as the API treats them.
 */
export declare function fetchReplayFromDb(db: Queryable, reportId: number, notBefore?: number): Promise<FetchedReplay>;
export type FetchLike = (url: string, init: {
    headers: Record<string, string>;
}) => Promise<{
    ok: boolean;
    status: number;
    statusText: string;
    json(): Promise<unknown>;
}>;
/** The admin endpoint's cookie name (`SESSION_COOKIE` in `accounts/routes.ts`). */
export declare const SESSION_COOKIE = "aegis_session";
/** Read the replay through the API's admin endpoint `GET /account/admin/feedback/:id/replay`. */
export declare function fetchReplayFromApi(baseUrl: string, session: string | undefined, reportId: number, fetchImpl?: FetchLike): Promise<FetchedReplay>;
//# sourceMappingURL=fetch.d.ts.map