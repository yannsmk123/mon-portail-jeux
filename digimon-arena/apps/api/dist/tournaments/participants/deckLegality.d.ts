import { type DeckFormat } from "@aegis/shared/deckFormat";
import { type TournamentBanlistCard } from "@aegis/shared";
/**
 * Deck legality for a competitive event, as a pure function of the deck and the banlist snapshot
 * the tournament froze at creation. It never reads the live banlist — not for copy limits and not
 * for pair topology — because a tournament that started under one banlist must keep judging decks
 * by that banlist for its whole life.
 *
 * The snapshot is the only restriction input: an empty list is the "none" policy and leaves only
 * the deck-building rules (sizes, egg/main separation, printed copy limits) in force.
 */
export declare const MAIN_DECK_SIZE = 50;
export declare const EGG_DECK_MAX = 5;
export type CompetitiveDeck = {
    mainDeck: readonly string[];
    eggDeck: readonly string[];
};
export type DeckViolation = {
    kind: "outside_format";
    cardId: string;
} | {
    kind: "unknown_card";
    cardId: string;
} | {
    kind: "main_deck_size";
    size: number;
    required: number;
} | {
    kind: "egg_deck_size";
    size: number;
    max: number;
} | {
    kind: "wrong_deck";
    cardId: string;
    belongsIn: "main" | "egg";
} | {
    kind: "banned";
    cardId: string;
} | {
    kind: "over_copy_limit";
    cardId: string;
    copies: number;
    allowed: number;
} | {
    kind: "banned_pair";
    cardId: string;
    conflictsWith: string;
};
export type DeckLegality = {
    legal: boolean;
    violations: DeckViolation[];
};
export declare function validateCompetitiveDeck(deck: CompetitiveDeck, banlistCards?: readonly TournamentBanlistCard[], format?: DeckFormat, allowBetaCards?: boolean): DeckLegality;
//# sourceMappingURL=deckLegality.d.ts.map