import { type ReplayRecord } from "../types.js";
/** A file or payload that is not a usable replay record; the message says why, for the user. */
export declare class ReplayRecordError extends Error {
    name: string;
}
/**
 * Check the shape a replay needs before the engine sees it. It is a structural check, not a full
 * schema: a record from a newer format, a bug report's raw body or an unrelated JSON file fails
 * here with a clear message instead of deep inside the engine.
 */
export declare function asReplayRecord(value: unknown, source: string): ReplayRecord;
export declare function readRecord(path: string): ReplayRecord;
/** Write JSON in the repository's format (Oxfmt), creating the directory. */
export declare function writeJson(path: string, value: unknown): void;
/** The record with only the inputs up to and including `lastInput`: what a fixture needs, no more. */
export declare function trimRecord(record: ReplayRecord, lastInput: number): ReplayRecord;
/**
 * `JSON.stringify(value, null, 2)` as Oxfmt (Prettier) prints JSON, so a committed fixture passes
 * `pnpm format:check` without a reformat: objects stay expanded one key per line, and an array of
 * primitives collapses onto one line when it fits in the print width (including the trailing comma).
 */
export declare function formatJson(value: unknown): string;
//# sourceMappingURL=records.d.ts.map