import { type Permanent, type Seat } from "@aegis/shared";
import type { AttackTarget, RejectReason } from "@aegis/shared";
import type { Restriction } from "../effects/EffectContext.js";
import type { GameStateAccess } from "../state/access.js";
/**
 * Attack/block legality predicates. Pure functions over GameState (via
 * GameStateAccess), mirroring Permanent.CanAttack / CanAttackTargetDigimon /
 *
 * The continuous "can-/cannot-" layer is read through an optional
 * {@link ContinuousLegalityReader} (the shared ContinuousEffectLedger): a recorded
 * `attack`/`attackPlayers`/`block` restriction forbids the action, and — per
 * Comprehensive Rules §16-5 / §11-4 — a block requires the blocker to have ＜Blocker＞
 * (printed in its text or granted by an effect). When no reader is supplied the
 * predicates keep the pre-continuous behavior (no restrictions; any unsuspended
 * Digimon may block), so the pure combat unit tests and the controller's default
 * path are unchanged; the GameEngine passes the live reader so production enforces
 * the rules.
 *
 * Each returns `null` when legal, or a stable RejectReason when not, so the
 * GameEngine can surface the contract's rejection codes directly
 * (API-CONTRACT.md section 4, "Intent validation contract").
 */
/**
 * The continuous-rule reads combat legality needs (the shared ContinuousEffectLedger
 * satisfies this). Optional everywhere so callers without the ledger keep the base
 * rules.
 */
export interface ContinuousLegalityReader {
    hasRestriction(permanentId: string, restriction: Restriction, sourceKind?: string, opts?: {
        byOpponentEffect?: boolean;
        byEffect?: boolean;
        inBattle?: boolean;
    }): boolean;
    hasKeyword(permanentId: string, keyword: string): boolean;
    /** Parameters of conferred keywords, including Fragment's trash count. */
    grantedKeywords?(permanentId: string): {
        keyword: string;
        amount?: number;
    }[];
    /** Target-scoped "this attacker can't attack this Digimon" prohibitions. */
    cannotAttackTarget?(attackerPermanentId: string, targetPermanentId: string): boolean;
    /**
     * Whether `permanentId` may also attack an opponent's UNSUSPENDED Digimon
     * (rule implementation grant, e.g. ST12-08). Optional so readers
     * without the grant store keep the base "only suspended defenders" rule.
     */
    canAttackUnsuspended?(permanentId: string): boolean;
    /**
     * Whether every active "can attack unsuspended" grant on `permanentId` is restricted to
     * defenders with NO digivolution cards (EX1-016/BT7-095). When true, the suspension relaxation
     * only applies to a defender with an empty digivolution stack. Optional so readers without the
     * grant store keep the unrestricted behavior.
     */
    canAttackUnsuspendedRequiresNoDigivolution?(permanentId: string): boolean;
    /** Whether an active grant accepts this exact unsuspended defender's constraints. */
    canAttackUnsuspendedTarget?(permanentId: string, defender: {
        level?: number;
        hasDigivolutionCards: boolean;
    }): boolean;
    /**
     * Whether `permanentId`'s ＜Vortex＞ attack may ALSO target a player
     * (VortexCanAttackPlayers grant, EX11-062). Optional so readers without the grant store keep the
     * base ＜Vortex＞ rule (Digimon-only attack targets, Comprehensive Rules §16-33).
     */
    vortexCanAttackPlayers?(permanentId: string): boolean;
    /**
     * Continuous kind grants ("treat as Digimon") on a permanent. A Tamer granted
     * Digimon kind is combat-eligible by effective type (HARD-01). Optional so
     * readers without the grant store keep the base (static-only) behavior.
     */
    grantedKinds?(permanentId: string): import("@aegis/shared").CardKind[];
}
/** Evade and Alliance pay an effect cost by suspending this Digimon. */
export declare function canPaySuspendCost(permanent: Permanent, reader?: ContinuousLegalityReader): boolean;
/** Collision's Blocker grant affects Digimon (CR 16-30-4), so opponent-effect immunity stops it. */
export declare function canGainCollisionBlocker(attacker: Permanent, recipient: Permanent, reader: ContinuousLegalityReader | undefined): boolean;
/**
 * Whether `permanent` is summoning-sick (Comprehensive Rules §7-1-2-1): it entered the field
 * on the current turn and has no ＜Rush＞, so it may not declare an ordinary attack.
 * Digivolving does NOT reset `enterFieldTurnCount`, so a Digimon that evolved onto an
 * established permanent is not sick. ＜Vortex＞ is a same-turn-attack grant of its own
 * (§16-33-1) and is applied by the caller, because it only exempts a Vortex declaration.
 *
 * Exported because the engine also publishes it to the client
 * (`Permanent.summoningSick`), which must not rebuild the rule from a turn counter.
 */
export declare function hasSummoningSickness(permanent: Permanent, turnCount: number, reader: ContinuousLegalityReader | undefined): boolean;
/**
 * Whether `attacker` has ＜Collision＞ — printed in its top card's effect text or
 * granted by an active continuous effect (the ledger). Comprehensive Rules §16-30:
 * while a Digimon with this effect is attacking, all of the opponent's Digimon gain
 * ＜Blocker＞ (checked here, in {@link canBlock}) and the opponent is forced to
 * block whenever able (enforced at the block-decline chokepoint,
 * `CombatController.resolveBlock`, since a "must act" compulsion is a decision-flow
 * concern, not a target-legality one).
 */
export declare function hasCollision(attacker: Permanent, reader: ContinuousLegalityReader | undefined): boolean;
/**
 * Can `attacker` (controlled by `seat`) legally declare an attack right now,
 * irrespective of the chosen target? Mirrors the attacker-side guards shared by
 * CanAttack and CanAttackTargetDigimon (documented behavior 2214):
 *   - has a top card and is a Digimon in a battle area,
 *   - controlled by the active player,
 *   - not already suspended, unless the effect declares the attack without suspending.
 *   - (summoning sickness) a Digimon that entered the field this turn may only
 *     attack if it has ＜Rush＞ or is declaring a ＜Vortex＞ attack. An effect that
 *     instructs a Digimon to attack does not by itself override §7-1-2-1.
 *
 * A continuous `attack` restriction ("can't attack") from the ledger forbids the
 * declaration outright (Comprehensive Rules §15: a "can't" rule wins).
 */
export declare function canAttackerDeclare(access: GameStateAccess, seat: Seat, attacker: Permanent, reader?: ContinuousLegalityReader, isVortex?: boolean, withoutSuspending?: boolean): RejectReason | null;
/**
 * Is `target` a legal object for `attacker`'s attack? Mirrors the target side of
 * CanAttackTargetDigimon (documented behavior) for the core slice:
 *   - { kind: "player" } is always legal (the security/player-direct attack);
 *   - { kind: "permanent" } must be an opponent's battle-area Digimon that is
 *     SUSPENDED, unless a "can attack unsuspended" grant relaxes that (see below).
 *
 * The `cantBeAttacked` restriction (ICanNotAttackTargetDefendingPermanentEffect) is read
 * from the continuous ledger below. ICanAttackTargetDefendingPermanentEffect
 * (attack-unsuspended grants) is modelled via `reader.canAttackUnsuspended` /
 * `reader.canAttackUnsuspendedRequiresNoDigivolution`, backed by the
 * `grantCanAttackUnsuspended` primitive.
 */
export declare function canAttackTarget(access: GameStateAccess, seat: Seat, attacker: Permanent, target: AttackTarget, reader?: ContinuousLegalityReader, isVortex?: boolean): RejectReason | null;
/**
 * Can `blocker` (an opponent permanent) block the current `attacker`? Mirrors
 * Permanent.CanBlock (documented behavior):
 *   - blocker has a top card, is a battle-area Digimon, and is NOT suspended;
 *   - blocker is controlled by the attacker's opponent;
 *   - the attacker is a Digimon (so it can be blocked);
 *   - (with a reader) the blocker has ＜Blocker＞ and no `block` restriction.
 *
 * Comprehensive Rules §16-5 / §11-4: only a Digimon WITH ＜Blocker＞ may block. When a
 * reader is supplied this is enforced (printed ＜Blocker＞ or a granted one), along with
 * the `block` "can't block" restriction. Without a reader the base behavior stands
 * (any unsuspended opponent Digimon may block) so the pure unit tests are unchanged.
 * ＜Collision＞ on the attacker (§16-30) grants every opponent Digimon ＜Blocker＞ for
 * this purpose, unless immune to the attacking Digimon's effects (CR 16-30-4).
 *
 * The companion "forced to block whenever possible" half of ＜Collision＞ is NOT a
 * target-legality question (it doesn't change who CAN block) — it is enforced where the
 * defending seat's decline is accepted or rejected: `CombatController.resolveBlock`.
 */
export declare function canBlock(access: GameStateAccess, attacker: Permanent, blocker: Permanent, reader?: ContinuousLegalityReader): RejectReason | null;
/** Opponent battle-area Digimon that may legally block the attacker right now. */
export declare function eligibleBlockers(access: GameStateAccess, attacker: Permanent, reader?: ContinuousLegalityReader): Permanent[];
//# sourceMappingURL=legality.d.ts.map