import type { FamousDecklist } from "@aegis/shared";
export type { BlockLabel, DeckEntry, MetaDeck } from "@aegis/shared";
/**
 * Content fingerprint of a list: sha256 over the sorted card ids. `deckVersion` is
 * authored and can drift from the cards; this cannot, so the legality suite pins
 * every version to its fingerprint and an unversioned edit fails loudly.
 */
export declare function deckFingerprint(decklist: FamousDecklist): string;
//# sourceMappingURL=types.d.ts.map