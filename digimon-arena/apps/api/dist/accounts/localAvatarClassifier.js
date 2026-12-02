import { Worker } from "node:worker_threads";
export function localAvatarClassifier({ modelPath, threshold, timeoutMs, idleMs, }) {
    let worker;
    let idleTimer;
    let nextId = 1;
    const pending = new Map();
    function settle(id, outcome) {
        const entry = pending.get(id);
        if (!entry)
            return;
        pending.delete(id);
        clearTimeout(entry.timer);
        if ("score" in outcome)
            entry.resolve(outcome.score);
        else
            entry.reject(outcome.error);
        if (!pending.size)
            scheduleIdleStop();
    }
    function stop() {
        const stopping = worker;
        worker = undefined;
        if (stopping)
            void stopping.terminate().catch(() => undefined);
    }
    function failAll(error) {
        for (const id of [...pending.keys()])
            settle(id, { error });
        stop();
    }
    function scheduleIdleStop() {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(stop, idleMs);
        idleTimer.unref();
    }
    function activeWorker() {
        clearTimeout(idleTimer);
        if (worker)
            return worker;
        const started = new Worker(new URL("./avatarNsfwWorker.js", import.meta.url), { workerData: { modelPath } });
        started.on("message", (reply) => settle(reply.id, reply.ok ? { score: reply.nsfw } : { error: new Error(`local_classifier_${reply.reason}`) }));
        started.on("error", (error) => failAll(error instanceof Error ? error : new Error(String(error))));
        started.on("exit", (code) => {
            if (worker !== started)
                return;
            worker = undefined;
            if (pending.size)
                failAll(new Error(`local_classifier_exited_${code}`));
        });
        worker = started;
        return started;
    }
    return {
        name: "local",
        async classify(image) {
            const target = activeWorker();
            const id = nextId++;
            const score = await new Promise((resolve, reject) => {
                const timer = setTimeout(() => {
                    settle(id, { error: new Error("local_classifier_timeout") });
                    if (worker === target)
                        stop();
                }, timeoutMs);
                pending.set(id, { resolve, reject, timer });
                target.postMessage({ id, bytes: image.bytes });
            });
            return score >= threshold ? "nsfw" : "safe";
        },
    };
}
