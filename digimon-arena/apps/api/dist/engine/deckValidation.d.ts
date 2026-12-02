import type { TournamentBanlistCard } from "@aegis/shared/tournaments/index";
import { type DeckFormat } from "@aegis/shared";
/**
 * Server-authoritative deck-legality gate (subsystem: deck-and-setup; BLK-05.2 /
 * SYS-05). The client-supplied deck is attacker-controlled input — the server owns
 * 100% of the rules, so an illegal deck must be rejected here, never trusted.
 *
 *   1. every cardId resolves to a known CardDefinition (no fabricated ids),
 *   2. main deck is exactly 50 and the egg deck is at most 5 (the `deck-and-setup`
 *      sizes, shared with `testDecks.assertLegalDeck`),
 *   3. Digi-Eggs may only appear in the egg deck; non-Digi-Eggs may only appear in
 *      the main deck (Comprehensive Rules §1-4),
 *   4. each distinct cardId's total count across the whole deck is within its
 *      default 4, lowered by an active banlist restriction (1 for restricted, 0 for
 *      banned), and printings that share a card number ("[Rule] Card Number: Also
 *      treated as [P-009]", `sharedCardNumberGroups`) share one such budget,
 *   5. no banned pair is present: a banned-pair card is legal alone but may not share
 *      a deck with its partner (`BANNED_PAIRS` in @aegis/shared).
 *   6. a card from a product that has not released yet (`isBetaOnlyCard`) may only be
 *      played in a beta-battle-mode match — see `betaBattleMode` below.
 */
export type DecklistValidation = {
    ok: true;
} | {
    ok: false;
    reason: string;
};
interface ReadonlyDecklist {
    readonly mainDeck: readonly string[];
    readonly eggDeck: readonly string[];
}
/**
 * Validate a decklist. `betaBattleMode` gates cards from an announced-but-unreleased
 * product (`isBetaOnlyCard`, e.g. EX13 ahead of its street date): such a card is
 * illegal outside a beta-battle-mode match, so a casual/ranked/tournament deck cannot
 * smuggle in a preview card that has not gone on sale yet.
 */
export declare function validateDecklist(deck: ReadonlyDecklist, options?: {
    betaBattleMode?: boolean;
    unlimited?: boolean;
    format?: DeckFormat;
    banlistCards?: readonly TournamentBanlistCard[];
}): DecklistValidation;
export {};
//# sourceMappingURL=deckValidation.d.ts.map