import type { Migration } from "../migrator.js";
/**
 * Public decks. A row is a frozen copy of one saved deck, taken when its owner publishes; it does
 * not follow later edits. `like_count` and `copy_count` are kept in step with their tables in the
 * same transaction, so listing by popularity never counts rows.
 */
export declare const communityDecks: Migration;
//# sourceMappingURL=019-community-decks.d.ts.map