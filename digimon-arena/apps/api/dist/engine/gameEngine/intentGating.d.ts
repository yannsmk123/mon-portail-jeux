import { type Intent } from "@aegis/shared";
import type { PlayCardCheck } from "../actions/index.js";
export declare const NO_DIGIVOLVE_TARGETS: readonly string[];
export declare const NO_LINK_TARGETS: readonly string[];
/** `CardInstance.projectedPlayCost` sentinel: this card has no projectable play cost right now. */
export declare const NO_PROJECTED_COST = -1;
/**
 * The verbs refused while an attack is resolving. Everything a seat does to its own board
 * belongs to a Main-phase action window, and CR section 11 gives the attack the board until
 * the battle ends. The combat responses (`declareBlock`, `declineBlock`, `respondCounter`,
 * `respondAlliance`, `respondEvade`, `respondBarrier`), `respondDecision`, `ready` and
 * `surrender` are deliberately absent: they drive the attack forward or end the match.
 */
export declare const ATTACK_BLOCKED_INTENTS: ReadonlySet<Intent["type"]>;
/**
 * A ＜Blast Digivolve＞ / ＜Blast DNA Digivolve＞ declaration, the one digivolve that belongs to
 * the defending seat's §11-3 Counter Timing window rather than to a Main-phase action window.
 * Its own validator enforces the open window, so {@link ATTACK_BLOCKED_INTENTS} exempts it
 * instead of refusing the keyword outright.
 */
export declare function isBlastDigivolve(intent: Intent): boolean;
/** A hand card reads as playable when it validates, or when only memory is short of a material-cost route. */
export declare function playableFromHand(check: PlayCardCheck, cardId: string, playCostReductionBlocked: boolean): boolean;
/**
 * Whether this card can be played through a material declaration (DigiXros §7-2 or
 * Assembly §7-3) that lowers its cost. The reduction depends on materials the player
 * has not chosen yet, so the plain play cost is not the price such a card actually
 * pays — see {@link GameEngine.syncHandAffordances}.
 */
export declare function hasMaterialCostRoute(cardId: string): boolean;
//# sourceMappingURL=intentGating.d.ts.map