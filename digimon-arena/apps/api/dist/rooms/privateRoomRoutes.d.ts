import type { Express } from "express";
/**
 * POST /room/lookup  { roomCode: string }
 * Resolves a private room code to its Colyseus room ID so the client can
 * joinById. Returns 404 if the code is unknown or the room is full/gone.
 */
export declare function installPrivateRoomRoutes(app: Express): void;
//# sourceMappingURL=privateRoomRoutes.d.ts.map