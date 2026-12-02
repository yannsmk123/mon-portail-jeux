export function hasDatabaseConfig(env) {
    return Boolean(env.DATABASE_URL || env.PGHOST || env.PGDATABASE || env.PGSERVICE);
}
