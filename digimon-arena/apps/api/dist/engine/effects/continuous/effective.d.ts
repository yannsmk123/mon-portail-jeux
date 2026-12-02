import { CardKind, type CardDefinition, type GameState, type Permanent, type Seat } from "@aegis/shared";
import type { ContinuousEffectLedger } from "../continuous.js";
import type { PlayMatch } from "./policies.js";
/**
 * Reading a permanent's effective identity — the printed card plus whatever the
 * ledger grants it — and the two predicates the play prohibitions match with.
 */
/** Whether a prohibition `mode` covers the requested play/move action. */
export declare function modeMatches(mode: "play" | "move" | "playOrMove", requested: "play" | "move"): boolean;
/** Does a card definition satisfy a PlayMatch predicate (kind AND optional DP cap)? */
export declare function playMatchesCard(match: PlayMatch, def: CardDefinition): boolean;
export declare function ownerSeatOfPermanent(state: GameState, permanentId: string): Seat;
/** Re-export the matcher so consumers can resolve a permanent's effective name set. */
export declare function effectiveNames(ledger: ContinuousEffectLedger, permanent: Permanent, printedName: string): string[];
/** Live base information used by printed and alternate digivolution requirements. */
export declare function effectiveDigivolutionBase(ledger: ContinuousEffectLedger, permanent: Permanent, printed: CardDefinition): CardDefinition;
/**
 * A permanent's EFFECTIVE color set: its printed colors UNIONED with every continuously
 * (BaseCardColors then each active color-grant appends, then Distinct; documented behavior).
 * The color-legality consumers read this instead of the printed colors so an "also treated
 * as <color>" grant is observed. `printedColors` are CardColor values (strings).
 */
export declare function effectiveColors(ledger: ContinuousEffectLedger, permanentId: string, printedColors: readonly string[]): string[];
/**
 * A permanent's EFFECTIVE card kinds: its printed `CardDefinition.kinds` UNIONED
 * layering (static kinds then each active KindGrant appends). The type-check
 * gates (combat legality, effect filter matching) read this instead of the
 * printed kinds so a "treated as a Digimon" grant (HARD-01) is observed.
 */
export declare function effectiveKinds(ledger: ContinuousEffectLedger, permanentId: string, printedKinds: readonly CardKind[]): CardKind[];
/** A permanent's printed traits unioned with active runtime trait grants. */
export declare function effectiveTraits(ledger: ContinuousEffectLedger, permanentId: string, printedTraits: readonly string[]): string[];
//# sourceMappingURL=effective.d.ts.map