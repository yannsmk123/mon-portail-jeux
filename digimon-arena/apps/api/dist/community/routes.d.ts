import type { Express, Request } from "express";
import type { AuthSession } from "../accounts/AccountStore.js";
import { type CommunityDeckStore } from "./CommunityDeckStore.js";
import type { DeckReportTracker } from "./deckReports.js";
import type { DeckReportStore } from "./DeckReportStore.js";
export type CommunityDeckRouteDeps = {
    app: Express;
    store: CommunityDeckStore;
    /** The session lookup the account routes already own, so there is one cookie reader. */
    session: (req: Request) => Promise<AuthSession | undefined>;
    reportStore: DeckReportStore;
    /** Optional public copy of each report; Postgres is always the record. */
    reports?: DeckReportTracker;
};
/**
 * Public decks. Reading is open to everyone, guests included; publishing, liking and counting a
 * copy need an account, because those are the numbers the ranking is built on.
 *
 * Reporting a deck also needs an account. Reports are stored for the admins' moderation queue;
 * hiding the deck or dismissing its reports closes them.
 */
export declare function installCommunityDeckRoutes({ app, store, session, reportStore, reports, }: CommunityDeckRouteDeps): void;
//# sourceMappingURL=routes.d.ts.map