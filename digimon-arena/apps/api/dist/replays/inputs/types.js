/**
 * A match replay: everything needed to rebuild one match on a fresh engine and feed it the same
 * inputs in the same order, and nothing else.
 *
 * It is sanitized by construction. {@link extractReplay} builds it field by field from the room's
 * `replay.*` and `intent.*` log lines, so chat, session ids, display names, account ids, room codes
 * and client metadata never reach it: there is no field for them to land in.
 */
export const REPLAY_FORMAT = "aegis-replay-inputs/1";
/*
 * `intent.received` / `intent.result` / `intent.failed` keep their existing shape; the room adds
 * `replaySeq` to all three (the result is matched to its intent by it) and `engineEvents` to
 * `intent.received`.
 */
