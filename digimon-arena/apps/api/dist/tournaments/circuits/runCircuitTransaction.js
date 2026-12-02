export async function runCircuitTransaction({ accounts, work }) {
    await accounts.ensureReady();
    const db = await accounts.pool.connect();
    try {
        await db.query("BEGIN");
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
