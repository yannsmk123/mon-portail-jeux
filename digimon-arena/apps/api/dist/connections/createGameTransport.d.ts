import type { Server } from "node:http";
import { WebSocketTransport } from "@colyseus/ws-transport";
type Params = {
    server: Server;
};
export declare function createGameTransport({ server }: Params): WebSocketTransport;
export {};
//# sourceMappingURL=createGameTransport.d.ts.map