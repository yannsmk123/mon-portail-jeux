import express from "express";
import { GAME_MESSAGE_LIMITS } from "@aegis/shared/protocol/gameMessageLimits";
export function installGameRequestBody({ app }) {
    app.use(express.json({ limit: GAME_MESSAGE_LIMITS.maxMessageBytes }));
}
