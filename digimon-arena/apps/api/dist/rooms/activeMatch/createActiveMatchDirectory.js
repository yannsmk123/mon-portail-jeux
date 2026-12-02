const ENTRY_TTL_SECONDS = 10 * 60;
export function createActiveMatchDirectory({ presence, keyPrefix = "" }) {
    const getKey = (accountId) => `${keyPrefix}active-match:${accountId}`;
    return {
        publish: async ({ accountId, roomId }) => {
            await presence.setex(getKey(accountId), roomId, ENTRY_TTL_SECONDS);
        },
        find: async (accountId) => {
            const roomId = await presence.get(getKey(accountId));
            return typeof roomId === "string" && roomId ? roomId : undefined;
        },
        release: async ({ accountId, roomId }) => {
            if ((await presence.get(getKey(accountId))) === roomId) {
                await presence.del(getKey(accountId));
            }
        },
    };
}
