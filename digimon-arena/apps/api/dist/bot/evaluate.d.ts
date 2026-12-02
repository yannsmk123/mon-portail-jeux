import type { Candidate } from "./candidates.js";
import type { BotProfile } from "./profiles.js";
import type { BotUnit, BotView } from "./view.js";
/**
 * The bot's single evaluation function.
 *
 * Every candidate action is scored in the same unit — roughly "memory points" — and the
 * policy plays the highest-scoring one. Passing the turn scores 0, so an action is taken
 * only when it is measurably better than doing nothing; that is what stops the bot from
 * overextending just because something is affordable.
 *
 * Depth is one ply plus two cheap lookaheads that a pure one-ply score cannot express:
 *   - LETHAL: an attack that resolves against an empty security stack wins the game, so
 *     it is scored above everything else;
 *   - TURN FORFEIT: an action that pushes memory across zero ends the turn, so its cost
 *     includes the attacks it throws away.
 *
 * No search tree: scoring one candidate is a handful of arithmetic operations over board
 * arrays that hold a few units each.
 */
/** A Digimon's worth on the board, in the same points as everything else. */
export declare function bodyValue(unit: {
    level: number;
    dp: number;
}): number;
/**
 * The memory this action costs us, in score points: cheap while it spends memory we
 * already hold, expensive once it hands memory to the opponent, and expensive again
 * because crossing zero ends the turn and forfeits every attack we had left.
 */
export declare function memoryPenalty(view: BotView, cost: number, profile: BotProfile): number;
/** Score one candidate action. Higher is better; passing the turn is exactly 0. */
export declare function scoreCandidate(view: BotView, candidate: Candidate, profile: BotProfile): number;
export interface BlockAppraisal {
    blockerPermanentId: string;
    score: number;
}
/**
 * Whether to spend a ＜Blocker＞ on the attack now in the window, and which one.
 *
 * A block trades our blocker's fate for one prevented security check (or for saving the
 * Digimon under attack), so the value scales with how close we are to losing: the last
 * security card is worth far more than the fifth.
 */
export declare function appraiseBlock(view: BotView, attacker: BotUnit | undefined, eligibleBlockerIds: readonly string[], attackTargetsPlayer: boolean, profile: BotProfile): BlockAppraisal | undefined;
/**
 * Whether to pay ＜Barrier＞ (trash the top security card) to save a Digimon: only when the
 * Digimon is worth more than the security card and losing that card is not fatal.
 */
export declare function shouldPayBarrier(view: BotView, permanentId: string, profile: BotProfile): boolean;
//# sourceMappingURL=evaluate.d.ts.map