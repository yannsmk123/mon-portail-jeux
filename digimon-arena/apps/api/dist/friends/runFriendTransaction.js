export async function runFriendTransaction({ accounts, accountIds, run, }) {
    await accounts.ensureReady();
    const client = await accounts.pool.connect();
    try {
        await client.query("BEGIN");
        for (const id of [...new Set(accountIds)].sort()) {
            await client.query("SELECT id FROM accounts WHERE id=$1 FOR UPDATE", [id]);
        }
        const result = await run(client);
        await client.query("COMMIT");
        return result;
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
    }
}
