import type { CardArt } from "./types.js";
/** Cosmetic printing IDs never become the card's rules identity. */
export declare function getCardArts(cardId: string): readonly CardArt[];
/** Reject foreign/unknown printing IDs and retain compatibility with older decks. */
export declare function resolveCardArt(cardId: string, artId?: string): CardArt;
//# sourceMappingURL=arts.d.ts.map