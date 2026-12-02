import type { Migration } from "../migrator.js";
/**
 * An index of replays kept in each player's own Google Drive. The server never stores the
 * file: a row starts unsaved when the room exports a finished match and becomes saved once
 * the client reports the Drive file id. Unsaved rows are removed after seven days.
 *
 * Numbered 026 before the merge with main; `IF NOT EXISTS` lets a database that ran it under that id start.
 */
export declare const accountReplays: Migration;
//# sourceMappingURL=029-account-replays.d.ts.map