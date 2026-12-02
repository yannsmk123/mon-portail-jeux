import { parentPort } from "node:worker_threads";
console.log = console.info = console.debug = console.warn = () => { };
await import("#api/cards/index");
const { runMatchupJob } = await import("#api/deckSimulation/runMatchupJob");
if (parentPort === null)
    throw new Error("Matchup worker requires a parent port");
const port = parentPort;
const active = new Map();
const send = (message) => port.postMessage(message);
port.on("message", (request) => {
    if (request.type === "cancel") {
        active.get(request.jobId)?.abort();
        return;
    }
    const { task } = request;
    const controller = new AbortController();
    active.set(task.jobId, controller);
    void runMatchupJob({
        task,
        signal: controller.signal,
        onGame: (game) => send({ type: "game", jobId: task.jobId, ...game }),
    })
        .then((end) => send({ type: "finished", jobId: task.jobId, end }))
        .catch((error) => send({ type: "failed", jobId: task.jobId, error: error instanceof Error ? error.message : String(error) }))
        .finally(() => active.delete(task.jobId));
});
send({ type: "ready" });
