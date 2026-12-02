import type { FuzzDeck } from "./battleFuzzer.js";
/** Stable newest-first ordering for catalog sources; unknown dates remain last. */
export declare function newestDeckSources<T extends {
    block: string;
}>(sources: readonly T[]): T[];
/** Parse an anonymized saved-deck export. Account ids and deck names are intentionally ignored. */
export declare function parseDeckCorpus(value: unknown): FuzzDeck[];
//# sourceMappingURL=deckCorpus.d.ts.map