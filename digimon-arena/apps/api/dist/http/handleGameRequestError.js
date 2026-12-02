import { ConnectionErrorCode } from "@aegis/shared/protocol/ConnectionErrorCode";
import { GAME_MESSAGE_LIMITS } from "@aegis/shared/protocol/gameMessageLimits";
export function handleGameRequestError(error, _req, res, next) {
    if (typeof error === "object" && error !== null && "type" in error && error.type === "entity.too.large") {
        res.status(413).json({
            code: ConnectionErrorCode.MESSAGE_TOO_LARGE.value,
            error: "The message is too large. Try sending a smaller selection.",
            maxMessageBytes: GAME_MESSAGE_LIMITS.maxMessageBytes,
        });
        return;
    }
    next(error);
}
