import { ServerError } from "colyseus";
import { log } from "#api/logger";
const JOIN_REFUSED_STATUS = 403;
export function refuseJoin({ roomId, reason, accountId }) {
    log(`[JOIN_REFUSED] ${JSON.stringify({ roomId, reason, accountId })}`);
    throw new ServerError(JOIN_REFUSED_STATUS, reason);
}
