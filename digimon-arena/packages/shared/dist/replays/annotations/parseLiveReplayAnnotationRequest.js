import { isReplayMarkerEmoji } from "#shared/replays/annotations/isReplayMarkerEmoji";
import { parseReplayNoteText } from "#shared/replays/annotations/parseReplayNoteText";
export function parseLiveReplayAnnotationRequest(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        return undefined;
    }
    const value = payload;
    if (value.kind === "marker" && isReplayMarkerEmoji(value.emoji)) {
        return { kind: "marker", emoji: value.emoji };
    }
    if (value.kind === "note") {
        const text = parseReplayNoteText(value.text);
        return text === undefined ? undefined : { kind: "note", text };
    }
    return undefined;
}
//# sourceMappingURL=parseLiveReplayAnnotationRequest.js.map