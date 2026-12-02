import { matchMaker } from "colyseus";
export async function resolveRoomOpponent({ roomId, accountId, }) {
    const [listing] = await matchMaker.query({ roomId });
    if (!listing) {
        return undefined;
    }
    return matchMaker.remoteRoomCall(roomId, "getOpponentAccountId", [accountId]);
}
