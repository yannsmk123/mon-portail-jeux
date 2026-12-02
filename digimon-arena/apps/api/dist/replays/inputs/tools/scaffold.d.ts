import type { ReplayRecord } from "../types.js";
export interface ScaffoldOptions {
    /** The input where the bug shows; the test replays up to it and the fixture keeps inputs 0..until. */
    until: number;
    /** Absolute path of the test file to write (`*.test.ts`). */
    testPath: string;
    /** Absolute path of `apps/api/src/replays/inputs`, which the test imports `runReplay` from. */
    replayDir: string;
    issue?: string;
}
export interface Scaffold {
    testPath: string;
    fixturePath: string;
    test: string;
    fixture: string;
}
/**
 * Render a regression test for a replayed bug and its trimmed fixture.
 *
 * The test passes as generated: it replays the match up to the input where the bug shows and
 * asserts the replay matches the recording so far. The bug's expected behaviour is an `it.todo`,
 * so vitest lists it as pending (the file still passes) until someone writes the assertion; a
 * placeholder that passes silently would read as coverage that does not exist.
 */
export declare function renderScaffold(record: ReplayRecord, options: ScaffoldOptions): Scaffold;
/** Write the scaffold; refuses to overwrite an existing test or fixture. */
export declare function writeScaffold(scaffold: Scaffold): void;
//# sourceMappingURL=scaffold.d.ts.map