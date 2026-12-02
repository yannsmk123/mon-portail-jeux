import { timingSafeEqual } from "node:crypto";
const DRAIN_ALLOWED_METHODS = new Set(["reconnect", "join", "joinbyid"]);
export function createDeploymentRuntime(options) {
    let acceptingNewRooms = options.acceptingNewRooms ?? true;
    const isAccepting = () => acceptingNewRooms && (options.canAcceptNewRooms?.() ?? true);
    const status = () => ({
        slot: options.slot,
        revision: options.revision,
        acceptingNewRooms: isAccepting(),
        activeRooms: options.activeRooms(),
        connectedClients: options.connectedClients(),
    });
    return {
        health: () => ({
            status: "ok",
            slot: options.slot,
            revision: options.revision,
            acceptingNewRooms: isAccepting(),
        }),
        status,
        isAuthorized: (authorization) => bearerMatches(authorization, options.adminToken),
        isReady: options.readiness,
        applyAcceptingNewRooms: (accepting) => {
            acceptingNewRooms = accepting;
        },
        drain: () => {
            acceptingNewRooms = false;
            options.broadcastAcceptingNewRooms?.(false);
            return status();
        },
        activate: () => {
            acceptingNewRooms = true;
            options.broadcastAcceptingNewRooms?.(true);
            return status();
        },
        allowMatchmaking: (method) => isAccepting() || DRAIN_ALLOWED_METHODS.has(method.toLocaleLowerCase()),
    };
}
export function installDeploymentRoutes({ app, runtime }) {
    app.get("/health", (_request, response) => {
        response.json(runtime.health());
    });
    app.get("/ready", async (_request, response) => {
        let ready = false;
        try {
            ready = await runtime.isReady();
        }
        catch {
            ready = false;
        }
        const health = runtime.health();
        response.status(ready ? 200 : 503).json({
            status: ready ? "ready" : "not_ready",
            slot: health.slot,
            revision: health.revision,
        });
    });
    app.get("/deployment/status", requireAdmin(runtime), (_request, response) => {
        response.json(runtime.status());
    });
    app.post("/deployment/drain", requireAdmin(runtime), (_request, response) => {
        response.json(runtime.drain());
    });
    app.post("/deployment/activate", requireAdmin(runtime), (_request, response) => {
        response.json(runtime.activate());
    });
    app.use("/matchmake", (request, response, next) => {
        const method = request.path.split("/").filter(Boolean)[0] ?? "";
        if (runtime.allowMatchmaking(method)) {
            next();
            return;
        }
        response.status(503).json({
            code: "AEGIS_DEPLOYMENT_DRAINING",
            error: "This game server is draining; retry on the active slot.",
        });
    });
}
function requireAdmin(runtime) {
    return (request, response, next) => {
        if (runtime.isAuthorized(request.header("authorization"))) {
            next();
            return;
        }
        response.sendStatus(401);
    };
}
function bearerMatches(authorization, expectedToken) {
    const prefix = "Bearer ";
    if (!authorization?.startsWith(prefix) || expectedToken.length === 0)
        return false;
    const provided = Buffer.from(authorization.slice(prefix.length));
    const expected = Buffer.from(expectedToken);
    return provided.length === expected.length && timingSafeEqual(provided, expected);
}
