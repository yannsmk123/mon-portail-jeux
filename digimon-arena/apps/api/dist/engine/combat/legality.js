import { getCardDefinition } from "@aegis/shared";
import { printedKeywordsOf } from "./keywords.js";
/** Evade and Alliance pay an effect cost by suspending this Digimon. */
export function canPaySuspendCost(permanent, reader) {
    return !permanent.isSuspended && reader?.hasRestriction(permanent.permanentId, "suspend") !== true;
}
function hasPrintedKeyword(permanent, keyword) {
    if (permanent.topCard === undefined)
        return false;
    const def = getCardDefinition(permanent.topCard.cardId);
    return printedKeywordsOf(def?.effectText).includes(keyword);
}
/**
 * Whether `attacker` has ＜Vortex＞ — printed in its top card's effect text or granted by an
 * active continuous effect (the ledger keyword store). A ＜Vortex＞ attack declaration is only
 * Permanent.CanAttack(isVortex:true) routes through the ＜Vortex＞ keyword's CanActivate).
 */
function hasVortex(attacker, reader) {
    if (reader?.hasKeyword(attacker.permanentId, "Vortex"))
        return true;
    return hasPrintedKeyword(attacker, "Vortex");
}
/**
 * Whether `permanent` has ＜Blocker＞ — printed in its top card's effect text or granted
 * by an active continuous effect (the ledger). Comprehensive Rules §16-5: only a
 * Digimon with ＜Blocker＞ may block.
 */
function hasBlocker(access, permanent, reader) {
    if (reader?.hasKeyword(permanent.permanentId, "Blocker"))
        return true;
    void access;
    return hasPrintedKeyword(permanent, "Blocker");
}
/**
 * Whether `permanent` has ＜Rush＞ — printed in its top card's effect text or granted
 * by an active continuous effect (the ledger). A Digimon with ＜Rush＞ may attack the
 * turn it enters the field.
 */
function hasRush(permanent, reader) {
    if (reader?.hasKeyword(permanent.permanentId, "Rush"))
        return true;
    return hasPrintedKeyword(permanent, "Rush");
}
/** Collision's Blocker grant affects Digimon (CR 16-30-4), so opponent-effect immunity stops it. */
export function canGainCollisionBlocker(attacker, recipient, reader) {
    return (hasCollision(attacker, reader) &&
        reader?.hasRestriction(recipient.permanentId, "beAffected", "Digimon", { byOpponentEffect: true }) !== true);
}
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
export function hasSummoningSickness(permanent, turnCount, reader) {
    return permanent.enterFieldTurnCount === turnCount && !hasRush(permanent, reader);
}
/**
 * Whether `attacker` has ＜Collision＞ — printed in its top card's effect text or
 * granted by an active continuous effect (the ledger). Comprehensive Rules §16-30:
 * while a Digimon with this effect is attacking, all of the opponent's Digimon gain
 * ＜Blocker＞ (checked here, in {@link canBlock}) and the opponent is forced to
 * block whenever able (enforced at the block-decline chokepoint,
 * `CombatController.resolveBlock`, since a "must act" compulsion is a decision-flow
 * concern, not a target-legality one).
 */
export function hasCollision(attacker, reader) {
    if (reader?.hasKeyword(attacker.permanentId, "Collision"))
        return true;
    return hasPrintedKeyword(attacker, "Collision");
}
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
export function canAttackerDeclare(access, seat, attacker, reader, isVortex, withoutSuspending = false) {
    if (attacker.topCard === undefined) {
        return "illegal-target";
    }
    if (access.controllerOf(attacker) !== seat) {
        return "illegal-target";
    }
    if (!access.isBattleAreaDigimon(attacker, reader)) {
        return "illegal-target";
    }
    // An ordinary attack requires an unsuspended Digimon because declaration suspends it.
    // An effect that explicitly attacks "without suspending" does not have that prerequisite;
    // BT26-080 Q7113 can suspend Bacchusmon itself as the cost and then make this attack.
    if (attacker.isSuspended && !withoutSuspending) {
        return "illegal-target";
    }
    // A ＜Vortex＞-mode attack declaration is legal only from a Digimon that actually has the
    // the keyword). A normal (non-Vortex) declaration is unaffected.
    if (isVortex === true && !hasVortex(attacker, reader)) {
        return "illegal-target";
    }
    // Summoning sickness (§7-1-2-1): effect-driven attacks obey this restriction too.
    // A Digimon that entered the field this turn may
    // only declare an attack if it has ＜Rush＞. Digivolving does NOT reset the
    // enterFieldTurnCount, so a Digimon that evolved onto an existing permanent
    // can attack (its host entered on a previous turn). §16-33-1: ＜Vortex＞ is
    // ALSO a same-turn-attack grant in its own right — a Vortex-mode declaration
    // from a Digimon with the keyword is exempt even without ＜Rush＞.
    if (hasSummoningSickness(attacker, access.game.turnCount, reader) &&
        !(isVortex === true && hasVortex(attacker, reader))) {
        return "illegal-target";
    }
    if (reader?.hasRestriction(attacker.permanentId, "attack")) {
        return "illegal-target";
    }
    // A continuous "can't suspend" restriction blocks a normal attack declaration: declaring an
    // attack taps (suspends) the attacker (documented behavior), so a Digimon that can't
    // suspend can't declare a tapping attack (KB BT23-024 Q5247 — the restricted opponent Digimon
    // can't suspend, hence can't attack). A "without suspending" attack (an effect-driven untapped
    // declaration) does NOT tap and is handled by the combat verb's `withoutTap`, so it bypasses
    // this guard; the player-intent attack path always taps and is gated here.
    if (!withoutSuspending && reader?.hasRestriction(attacker.permanentId, "suspend")) {
        return "illegal-target";
    }
    // CR 11-1-2: only the turn player can attack, so an effect that says "this Digimon may
    // attack" does nothing during the opponent's turn (KB Q2891).
    if (access.game.turnSeat !== seat) {
        return "not-your-turn";
    }
    return null;
}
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
export function canAttackTarget(access, seat, attacker, target, reader, isVortex) {
    if (target.kind === "player") {
        // A continuous `attackPlayers` restriction ("can't attack the player /
        // can't attack players") forbids a player-directed attack.
        if (reader?.hasRestriction(attacker.permanentId, "attackPlayers")) {
            return "illegal-target";
        }
        if (reader?.hasRestriction(attacker.permanentId, "attackOnlySuspendedDigimon")) {
            return "illegal-target";
        }
        // canAttackPlayerCondition): a ＜Vortex＞ attack targets an opponent's DIGIMON only. A player
        // target is legal ONLY when a VortexCanAttackPlayers grant relaxes it for this attacker
        // (EX11-062, KB Q5920). A NON-Vortex (normal) attack is unaffected — players stay
        // unconditionally legal, so existing combat is unchanged.
        if (isVortex === true && reader?.vortexCanAttackPlayers?.(attacker.permanentId) !== true) {
            return "illegal-target";
        }
        return null;
    }
    const defender = access.permanentById(target.permanentId);
    if (defender === undefined) {
        return "illegal-target";
    }
    if (access.controllerOf(defender) !== access.opponentOf(seat)) {
        return "illegal-target";
    }
    if (!access.isBattleAreaDigimon(defender, reader)) {
        return "illegal-target";
    }
    // "Can't attack Digimon" is target-specific: the attacker may still declare an attack
    // against a player, and a later block may still redirect that attack into a battle.
    if (reader?.hasRestriction(attacker.permanentId, "cantAttackDigimon")) {
        return "illegal-target";
    }
    // A continuous "can't be attacked" restriction on the defender forbids targeting it,
    // regardless of suspension (GainCanNotBeAttacked, e.g. P-086).
    if (reader?.hasRestriction(target.permanentId, "cantBeAttacked")) {
        return "illegal-target";
    }
    if (reader?.cannotAttackTarget?.(attacker.permanentId, target.permanentId) === true) {
        return "illegal-target";
    }
    if (!defender.isSuspended) {
        if (reader?.hasRestriction(attacker.permanentId, "attackOnlySuspendedDigimon")) {
            return "illegal-target";
        }
        // Base rule: only suspended Digimon may be attacked, unless the attacker carries a
        // separate "can also attack unsuspended Digimon" grant (for example, ST12-08).
        // ＜Vortex＞ changes when the attack may happen and lets a newly played Digimon attack;
        // it does not relax the normal suspension requirement for the target.
        const defenderLevel = defender.topCard === undefined ? undefined : getCardDefinition(defender.topCard.cardId)?.level;
        const exactGrantAllows = reader?.canAttackUnsuspendedTarget?.(attacker.permanentId, {
            level: defenderLevel,
            hasDigivolutionCards: defender.stack.length > 0,
        });
        if (reader?.canAttackUnsuspendedTarget !== undefined) {
            if (exactGrantAllows !== true)
                return "illegal-target";
        }
        else if (reader?.canAttackUnsuspended?.(attacker.permanentId) !== true) {
            return "illegal-target";
        }
        // A "with no digivolution cards" grant (EX1-016/BT7-095) only relaxes the rule for a
        // defender whose digivolution stack is empty.
        if (exactGrantAllows === undefined &&
            reader?.canAttackUnsuspendedRequiresNoDigivolution?.(attacker.permanentId) === true &&
            defender.stack.length > 0) {
            return "illegal-target";
        }
    }
    return null;
}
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
export function canBlock(access, attacker, blocker, reader) {
    if (blocker.topCard === undefined) {
        return "illegal-target";
    }
    if (!access.isBattleAreaDigimon(blocker, reader)) {
        return "illegal-target";
    }
    if (blocker.isSuspended) {
        return "illegal-target";
    }
    const attackerSeat = access.controllerOf(attacker);
    if (access.controllerOf(blocker) !== access.opponentOf(attackerSeat)) {
        return "illegal-target";
    }
    if (!access.isBattleAreaDigimon(attacker, reader)) {
        return "illegal-target";
    }
    if (reader !== undefined) {
        // A continuous "can't be blocked" rule on the ATTACKER forbids every block
        // (GainCanNotBlockPlayerEffect, e.g. BT6-028 ＜Digi-Burst 2＞): the opponent's
        // Digimon can't change the target of attack by blocking (KB BT6-028 Q1419).
        if (reader.hasRestriction(attacker.permanentId, "cantBeBlocked")) {
            return "illegal-target";
        }
        // BT1-034: only blockers with at least one digivolution card may block this attacker.
        // Keep this distinct from blanket `cantBeBlocked`; a sourced blocker remains legal.
        if (reader.hasRestriction(attacker.permanentId, "cantBeBlockedByNoDigivolution") && blocker.stack.length === 0) {
            return "illegal-target";
        }
        // A block IS an attack-target switch (§12-1-1: "a rule that allows a player to switch an
        // attack target"), so a continuous "this Digimon's attack target can't change" on the
        // ATTACKER forbids every block too (LM-039, EX7-022, BT13-029).
        if (reader.hasRestriction(attacker.permanentId, "attackTargetChange")) {
            return "illegal-target";
        }
        if (reader.hasRestriction(blocker.permanentId, "block")) {
            return "illegal-target";
        }
        // Blocking activates by suspending the Digimon (§16-5-1). If a continuous
        // rule forbids that suspension, the activation cost cannot be paid and the
        // Digimon is not an eligible blocker. Check this while constructing the
        // window as well as when declareBlock re-runs canBlock, so a lock gained
        // after the window opened is also honored.
        if (reader.hasRestriction(blocker.permanentId, "suspend")) {
            return "illegal-target";
        }
        if (!hasBlocker(access, blocker, reader) && !canGainCollisionBlocker(attacker, blocker, reader)) {
            return "illegal-target"; // §16-5: a block requires ＜Blocker＞, unless the attacker's ＜Collision＞ grants it (§16-30)
        }
    }
    return null;
}
/** Opponent battle-area Digimon that may legally block the attacker right now. */
export function eligibleBlockers(access, attacker, reader) {
    const attackerSeat = access.controllerOf(attacker);
    const defendingSeat = access.opponentOf(attackerSeat);
    return access
        .battleAreaPermanents(defendingSeat)
        .filter((blocker) => canBlock(access, attacker, blocker, reader) === null);
}
