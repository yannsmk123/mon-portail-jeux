import { type ReplayRun } from "./run.js";
import type { ReplayDivergence, ReplayRecord } from "./types.js";
export interface ExportPlayerReplayOptions {
    /** Stop before applying `inputs[until]`, as `runReplay`'s `untilInput`; the match is then ended. */
    until?: number;
    /** Called once the record's inputs have run, before the export ends the match. */
    inspect?: (run: ReplayRun) => void;
}
export interface ExportedPlayerReplay {
    /** The gzipped `MatchReplay` JSON, as the room's replay download carries it. */
    file: Buffer;
    frames: number;
    divergences: ReplayDivergence[];
    /** "surrender" when the record (or `until`) stopped before the game was over. */
    endedBy: "recording" | "surrender";
}
/**
 * Re-execute a record and write it as the owner's player replay file, the file the web viewer opens
 * (Profile → Replays → Open file).
 *
 * The frames come from the room's own `ReplayRecording`, captured where the room captures them:
 * at every batch close, from the match start on. The viewer only opens finished games, so a run
 * that stops before the end (a cut log, or `until`) is ended by seat 0 surrendering, through the
 * same batch path, and seat 1 wins. Both hands are visible, as in a participant's download.
 */
export declare function exportPlayerReplay(record: ReplayRecord, options?: ExportPlayerReplayOptions): Promise<ExportedPlayerReplay>;
//# sourceMappingURL=export.d.ts.map