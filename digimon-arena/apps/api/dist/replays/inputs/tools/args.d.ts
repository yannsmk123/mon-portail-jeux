/** A parsed `pnpm replay` invocation. Paths are as given; the caller resolves them. */
export type ReplayCommand = {
    command: "help";
    topic?: ReplayCommandName;
} | {
    command: "fetch";
    reportId: number;
    out?: string;
    url?: string;
} | {
    command: "extract";
    matchId: string;
    logDir?: string;
    out?: string;
} | {
    command: "run";
    file: string;
    until?: number;
    json: boolean;
    export?: string;
} | {
    command: "inputs";
    file: string;
    from?: number;
    to?: number;
} | {
    command: "scaffold";
    file: string;
    until: number;
    out: string;
    issue?: string;
};
export type ReplayCommandName = Exclude<ReplayCommand["command"], "help">;
/** A command line that cannot be run; the message says why, for the user. */
export declare class UsageError extends Error {
    readonly topic?: ReplayCommandName | undefined;
    name: string;
    constructor(message: string, topic?: ReplayCommandName | undefined);
}
export declare const HELP = "Usage: pnpm replay <command> [options]\n\nReproduce a reported match from its replay record (format aegis-replay-inputs/1).\n\nCommands:\n  fetch <reportId>    Download the replay saved with a bug report\n  extract <matchId>   Build a replay from the API's JSONL logs\n  inputs <file>       List the recorded inputs, to find the moment of the bug\n  run <file>          Replay the match; report divergences, position and board\n  scaffold <file>     Write a vitest regression test from the replay\n\nRun \"pnpm replay <command> --help\" for its options. Relative paths resolve against the\ndirectory pnpm was run from. Replays hold both decklists and every action (no names or chat):\nkeep them in replays/ (git-ignored) and commit only trimmed test fixtures.";
export declare function usageFor(topic?: ReplayCommandName): string;
export declare function parseReplayArgs(argv: readonly string[]): ReplayCommand;
//# sourceMappingURL=args.d.ts.map