import type { trainingMetadata } from "./metadata.js";
import type { TrainingWindow } from "./policy.js";
export interface InferenceClientOptions {
    command: string;
    args: string[];
    metadata: ReturnType<typeof trainingMetadata>;
    startupTimeoutMs?: number;
    requestTimeoutMs?: number;
    maxPending?: number;
}
/** One local worker, one active frame, and a bounded FIFO shared by its bot seats. */
export declare class InferenceClient {
    private readonly child;
    private readonly expectedMetadata;
    private readonly requestTimeoutMs;
    private readonly maxPending;
    private readonly queue;
    private active;
    private nextId;
    private buffer;
    private stderr;
    private failure;
    private ready;
    private requestTimer;
    private startupTimer;
    private killTimer;
    private readonly startup;
    private readonly exited;
    private resolveStartup;
    private rejectStartup;
    private checkpointHash;
    static start(options: InferenceClientOptions): Promise<InferenceClient>;
    private constructor();
    get checkpointSha256(): string;
    choose(window: TrainingWindow, signal: AbortSignal): Promise<number>;
    close(): Promise<void>;
    private abortError;
    private pump;
    private receive;
    private message;
    private fail;
}
//# sourceMappingURL=inferenceClient.d.ts.map