import { WebSocketTransport } from "@colyseus/ws-transport";
import { GAME_MESSAGE_LIMITS } from "@aegis/shared/protocol/gameMessageLimits";
export function createGameTransport({ server }) {
    return new WebSocketTransport({ server, maxPayload: GAME_MESSAGE_LIMITS.maxMessageBytes });
}
