import type { ReplayCommand } from "#api/replays/inputs/tools/args";
import { type FetchLike, type Queryable } from "#api/replays/inputs/tools/fetch";
/** Everything a command touches outside the file system, so tests can run commands in-process. */
export interface CommandIo {
    out(line: string): void;
    err(line: string): void;
    env: NodeJS.ProcessEnv;
    /** The directory relative paths resolve against (where the user ran pnpm). */
    cwd: string;
    /** Open the database `fetch` reads; returns it with a function that closes it. */
    connect?: (env: NodeJS.ProcessEnv) => Promise<{
        db: Queryable;
        close(): Promise<void>;
    }>;
    fetch?: FetchLike;
}
/** Run one parsed command; resolves to the process exit code. */
export declare function runCommand(command: ReplayCommand, io: CommandIo): Promise<number>;
//# sourceMappingURL=commands.d.ts.map