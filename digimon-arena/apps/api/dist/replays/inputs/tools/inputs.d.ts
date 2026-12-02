import type { ReplayInput, ReplayRecord } from "../types.js";
/** The intent's own fields after its type, as `key=value` (objects as compact JSON). */
export declare function intentDetails(intent: Record<string, unknown>): string;
/** What the recorded match did with an intent: `ok`, `rejected(<reason>)`, `threw`, or `?`. */
export declare function recordedOutcome(input: Extract<ReplayInput, {
    kind: "intent";
}>): string;
/**
 * One input on one line: `#index kind seat N <what> [outcome] sv=<stateVersion>`, plus the room
 * site when the room issued it mid-resolution. Meant to be grepped and read by people and agents.
 */
export declare function describeInput(input: ReplayInput, index: number, indexWidth?: number): string;
/** The `inputs` command: every input in `[from, to]` (inclusive), one line each. */
export declare function listInputs(record: ReplayRecord, range?: {
    from?: number;
    to?: number;
}): string[];
//# sourceMappingURL=inputs.d.ts.map