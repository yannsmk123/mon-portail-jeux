export async function runRankedTransaction({ accounts, work, serialize = true }) {
    await accounts.ensureReady();
    const db = await accounts.pool.connect();
    try {
        await db.query("BEGIN");
        if (serialize) {
            await db.query("SELECT id FROM ranked_control WHERE id=1 FOR UPDATE");
        }
        const result = await work(db);
        await db.query("COMMIT");
        return result;
    }
    catch (error) {
        await db.query("ROLLBACK");
        throw error;
    }
    finally {
        db.release();
    }
}
