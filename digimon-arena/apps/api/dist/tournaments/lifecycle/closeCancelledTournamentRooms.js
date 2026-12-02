import { matchMaker } from "colyseus";
import { logError } from "#api/logger";
export async function closeCancelledTournamentRooms(roomIds) {
    await Promise.all(roomIds.map(async (roomId) => {
        try {
            const [listing] = await matchMaker.query({ roomId });
            if (!listing)
                return;
            await matchMaker.remoteRoomCall(roomId, "closeForCancelledTournament", []);
        }
        catch (error) {
            logError(`[tournaments] closing cancelled tournament room ${roomId} failed`, error);
        }
    }));
}
