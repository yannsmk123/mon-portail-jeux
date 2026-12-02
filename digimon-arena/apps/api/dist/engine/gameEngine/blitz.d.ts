import type { IntentResult, Seat } from "@aegis/shared";
import type { AttackIntent } from "../actions/index.js";
import type { AttackDecisionProvenance } from "../effects/context/primitives/index.js";
import type { GameEngine } from "../GameEngine.js";
/** An activated ＜Blitz＞ whose resolving effect is waiting for the attack declaration. */
export interface PendingBlitzAttack {
    readonly seat: Seat;
    readonly attackerPermanentId: string;
    /** "player" or opponent permanent ids the attack may target. */
    readonly targetIds: readonly string[];
    readonly settle: (targetId: string | undefined) => void;
}
/**
 * ＜Blitz＞ (CR §16-16): the controller may activate it, then declares the attack like any
 * other attack. The effect that processes it stays paused until that declaration arrives.
 */
export declare function awaitBlitzAttackDeclaration(engine: GameEngine, seat: Seat, attackerPermanentId: string, targetIds: readonly string[], provenance?: AttackDecisionProvenance): Promise<string | undefined>;
/** Route the attack intent that declares a pending ＜Blitz＞ attack. */
export declare function declareBlitzAttack(engine: GameEngine, pending: PendingBlitzAttack, seat: Seat, intent: AttackIntent): IntentResult;
//# sourceMappingURL=blitz.d.ts.map