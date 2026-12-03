// Direct solo admission: use the existing ready message, after the first state sync.
// Keep the old HTTP bot/join route as a fallback for older clients and errors.
export function directSoloReady(room, client, intent, validators) {
    const settings = intent?.arenaSoloV32;
    if (intent?.type !== "ready" || !settings || typeof settings !== "object" || Array.isArray(settings)) return false;
    if (!room.isBotRoom || room.isRankedRoom || room.isTournamentRoom || room.isPrivate ||
        room.seatByClient.get(client.sessionId) !== 0 || room.clients.length !== 1 ||
        room.clients[0]?.sessionId !== client.sessionId || room.matchStartRequested || room.state.gameOver) return false;
    const { botDeckId, botDifficulty, botStyle } = settings;
    if ((botDeckId !== undefined && (typeof botDeckId !== "string" || botDeckId.length > 256)) ||
        (botDifficulty !== undefined && !validators.isBotDifficulty(botDifficulty)) ||
        (botStyle !== undefined && !validators.isBotStyle(botStyle))) return false;
    return room.addBot({ botDeckId, botDifficulty, botStyle }) === true;
}
