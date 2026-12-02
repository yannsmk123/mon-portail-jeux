import { matchMaker } from "colyseus";
import { roomCodeDirectory } from "#api/rooms/AegisRoom";
export async function canWatchSocialRoom({ code, viewerId }) {
    const roomId = await roomCodeDirectory().resolve(code);
    if (!roomId || !(await matchMaker.query({ roomId })).length) {
        return false;
    }
    return matchMaker.remoteRoomCall(roomId, "canSpectateAccount", [viewerId, code]);
}
