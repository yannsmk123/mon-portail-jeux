import { LiveReplayAnnotationRejection } from "@aegis/shared/replays/annotations/LiveReplayAnnotationRejection";
import { parseLiveReplayAnnotationRequest } from "@aegis/shared/replays/annotations/parseLiveReplayAnnotationRequest";
import { LIVE_REPLAY_ANNOTATION_COOLDOWN_MS } from "@aegis/shared/replays/annotations/replayAnnotationLimits";
function reject(reason) {
    return { kind: "rejected", reason };
}
export class LiveReplayAnnotator {
    constructor(port) {
        this.port = port;
        this.lastAcceptedAt = new Map();
        this.now = port.now ?? Date.now;
    }
    async handle({ authorId, payload }) {
        const request = parseLiveReplayAnnotationRequest(payload);
        if (!request) {
            return reject(LiveReplayAnnotationRejection.INVALID.value);
        }
        if (!authorId) {
            return reject(LiveReplayAnnotationRejection.SIGN_IN_REQUIRED.value);
        }
        const recording = this.port.recording();
        if (!recording || recording.exceededLimit || recording.frameCount === 0) {
            return reject(LiveReplayAnnotationRejection.UNAVAILABLE.value);
        }
        const now = this.now();
        const last = this.lastAcceptedAt.get(authorId);
        if (last !== undefined && now - last < LIVE_REPLAY_ANNOTATION_COOLDOWN_MS) {
            return reject(LiveReplayAnnotationRejection.TOO_FAST.value);
        }
        this.lastAcceptedAt.set(authorId, now);
        const moment = {
            authorId,
            matchId: recording.id,
            frameIndex: recording.frameCount - 1,
            turn: this.port.turn(),
            now,
        };
        if (request.kind === "note") {
            const result = await this.port.store.addNote({ ...moment, text: request.text });
            if (result.kind === "limit_reached") {
                return reject(LiveReplayAnnotationRejection.LIMIT_REACHED.value);
            }
            return { kind: "note", note: result.note };
        }
        const result = await this.port.store.addMarker({ ...moment, emoji: request.emoji });
        if (result.kind === "limit_reached") {
            return reject(LiveReplayAnnotationRejection.LIMIT_REACHED.value);
        }
        return { kind: "marker", marker: result.marker };
    }
}
