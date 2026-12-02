import type { Clock, DeadlineScheduler } from "./DeadlineScheduler.js";
export type DeadlineWorker = {
    /** Resolves once the loop has stopped and any pass in flight has finished. */
    stop: () => Promise<void>;
    /** Runs one pass now. The loop uses it; tests drive it directly instead of waiting on timers. */
    runOnce: () => Promise<number>;
};
export declare const DEFAULT_DEADLINE_INTERVAL_MS = 5000;
/**
 * Polls the deadline queue until told to stop.
 *
 * The first pass runs immediately, before any interval elapses. That is the restart recovery: a
 * process that comes up after a crash, a deploy or an overnight gap finds every overdue row
 * already waiting and applies it at once, rather than letting a fresh timer decide when the past
 * gets dealt with.
 *
 * Passes never overlap — the next one is scheduled only after the current one settles — so a slow
 * batch produces a slower loop, not a pile of concurrent workers competing for the same leases.
 *
 * Stopping is cooperative and immediate: the timer is cleared and the in-flight pass is awaited.
 * Nothing is left holding a lease deliberately, and nothing needs to be: leases are short and the
 * commands are idempotent, so a process killed mid-pass costs at most one lease's worth of delay
 * before another instance retries the same row to the same effect. This is what lets the deployment
 * drain shut the loop down without draining the queue first.
 *
 * The timer is unref'd, so the worker alone never keeps the process alive.
 */
export declare function startDeadlineWorker(options: {
    scheduler: DeadlineScheduler;
    /**
     * Extra reconciliation pass run after the deadlines, e.g. `SwissProgram.sweepOpenTournaments` —
     * the guarantee behind the in-memory round-close notification. Failures are logged, never fatal.
     */
    sweep?: (now: number) => Promise<number>;
    intervalMs?: number;
    clock?: Clock;
}): DeadlineWorker;
//# sourceMappingURL=worker.d.ts.map