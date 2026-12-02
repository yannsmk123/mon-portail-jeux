import type { ReplayAnnotationStore } from "#api/replays/annotations/ReplayAnnotationStore";
import type { LiveReplayAnnotationResult } from "@aegis/shared/replays/annotations/LiveReplayAnnotation";
type LiveRecording = {
    id: string;
    frameCount: number;
    exceededLimit: boolean;
};
type Port = {
    store: Pick<ReplayAnnotationStore, "addMarker" | "addNote">;
    recording: () => LiveRecording | undefined;
    turn: () => number;
    now?: () => number;
};
type HandleParams = {
    authorId: string | undefined;
    payload: unknown;
};
export declare class LiveReplayAnnotator {
    private readonly port;
    private readonly lastAcceptedAt;
    private readonly now;
    constructor(port: Port);
    handle({ authorId, payload }: HandleParams): Promise<LiveReplayAnnotationResult>;
}
export {};
//# sourceMappingURL=LiveReplayAnnotator.d.ts.map