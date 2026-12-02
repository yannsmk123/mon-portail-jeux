import { newDb } from "pg-mem";
export function createMemoryDatabase(options) {
    const db = newDb(options);
    db.public.interceptQueries((query) => (/^LOCK TABLE /i.test(query) ? [] : null));
    return db;
}
