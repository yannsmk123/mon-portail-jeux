import type { Pool, PoolClient } from "pg";
export type Queryable = Pick<Pool | PoolClient, "query">;
export type Migration = {
    id: string;
    lock?: string;
    up: string | ((db: Queryable) => Promise<void>);
};
export type ReleaseLock = () => Promise<void>;
export type AcquireLock = (pool: Pool) => Promise<ReleaseLock>;
/**
 * Applies pending migrations in `id` order, one transaction each, and records them in
 * `schema_migrations` so re-runs are no-ops. Ids must be immutable once released: an applied
 * migration is never re-run, so edits to its body reach existing installations only as a new id.
 *
 * The whole run is serialized by a lock because multiple API containers can boot against one
 * database during a fixed-slot rollout: without it both compute the same pending list and the
 * loser dies on a duplicate `schema_migrations` insert. `acquireLock` is a seam for tests;
 * production uses the Postgres advisory lock.
 */
export declare function runMigrations(pool: Pool, migrations: readonly Migration[], acquireLock?: AcquireLock): Promise<string[]>;
/**
 * Session-level `pg_advisory_lock` held on its own connection for the length of the run, so the
 * per-migration transactions can commit under it. Falls back to no locking when the server has no
 * advisory locks at all, which today means only pg-mem: an in-process fake backing a single test
 * process has no second writer to exclude.
 */
export declare function acquireAdvisoryLock(pool: Pool): Promise<ReleaseLock>;
//# sourceMappingURL=migrator.d.ts.map