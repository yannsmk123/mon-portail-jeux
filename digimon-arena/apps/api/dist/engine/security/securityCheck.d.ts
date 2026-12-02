import { EffectTiming, type CardInstance, type GameState, type Permanent, type Seat, type ServerEvent } from "@aegis/shared";
import type { WinCheck } from "./winCheck.js";
/**
 * Security check resolution: the heart of security-and-win-check.
 *
 * Subsystem: security-and-win-check.
 * Source: documented behavior `ISecurityCheck.SecurityCheck()` (the flip-and-resolve
 * loop), documented behavior `IBattle` (battle vs the revealed security Digimon),
 * documented behavior `DetermineAttackOutcome` (the empty-security loss check), and
 * documented behavior `Strike` (how many security cards a single attack checks).
 *
 * Behaviour implemented (presentation UI / animation / coroutine yields stripped):
 *   1. Strike == 0 => no check happens at all.
 *   2. A player-directed attack with Strike >= 1 into EMPTY security => the
 *      attacker's controller wins immediately (loss = "security").
 *   3. Otherwise loop up to `Strike` times while security cards remain:
 *      a. take the top security card (security[0]), reveal it (faceUp = true) and
 *         announce the reveal (`securityRevealed`) before anything it causes,
 *      b. remove the checked card into its temporary no-area context,
 *      c. run its immediate [Security] effect, then the simultaneous check/removal pool,
 *      d. if the checked card is still a Security Digimon, battle the attacker,
 *      e. move the checked card to trash unless an effect relocated it,
 *      f. stop early if the attacker has left play.
 *
 * The immediate Security effect precedes other activations: CR 15-16-10-2 — "a triggered [Security]
 * effect will immediately activate without pending activation. Therefore, [Security]
 * effects take precedence for activation even when they trigger simultaneously with
 * other effects" — confirmed by KB Q6085/Q2221.
 *
 * Removal and its watchers precede the battle (Comprehensive Rules 13-1-6: "a checked card is
 * removed from the security stack" happens at the check; the battle is the later
 * 13-1-8-3 step). So an attacker deleted BY the battle still fires its
 * whenSecurityRemoved watchers (e.g. BT14-001's inherited ＜Draw 1＞), while one removed
 * by the [Security] effect does not (KB Q2611/Q2629).
 *
 * Reveal, OnSecurityCheck, OnLoseSecurity and security-removal watchers share one pending
 * activation pool. The engine snapshots eligibility before the immediate Security effect,
 * then permits controller ordering across all families (Q4284, CR 15-4-3-5).
 *
 * The pieces this subsystem does not own — firing the effect stack at a timing
 * window, activating a card's [Security] effect, and the concrete deletePermanent
 * primitive — are injected as `SecurityCheckDeps` so this control flow is complete
 * and testable now, and the real implementations (effect-stack-resolution,
 * effect-framework, effect-primitives) plug in without touching this file.
 */
/** Identifies the attacking permanent for the check (it may leave play mid-check). */
export interface SecurityCheckAttacker {
    permanentId: string;
}
/**
 * What opened the check. A player-directed attack is the only one that can win the game
 * against an empty security stack (Comprehensive Rules 11-5-1-2); ＜Piercing＞ follows a
 * battle against a Digimon and never wins (16-7, and the reference client's
 * `SecurityCards.Count >= 1` guard).
 */
export type SecurityCheckReason = "attack" | "piercing";
export interface SecurityCheckOptions {
    /** A previously triggered Piercing check can activate from last-known information. */
    allowMissingAttacker?: boolean;
}
/**
 * Ports the security check needs from subsystems it does not own. The engine
 * supplies these; unit tests supply fakes.
 */
export interface SecurityCheckDeps {
    /** Expire battle-scoped grants after an actual Security Digimon battle and its reactions. */
    sweepEndOfBattle?(scopeId?: number): Promise<void>;
    beginBattleScope?(): number;
    endBattleScope?(scopeId: number): void;
    /** Re-derive live auras before deciding whether another check remains. */
    recomputeContinuousEffects?(): Promise<void>;
    /**
     * Security attack count for this attack (documented behavior `Strike`). Base flow is 1;
     * ＜Security Attack +N＞ grants raise it. The engine binds this to a reader summing
     * the attacker's SecurityAttack keyword grants onto the base 1.
     */
    strikeFor(attacker: SecurityCheckAttacker): number;
    /** Live lookup of the attacker permanent, or undefined once it has left play. */
    permanentById(permanentId: string): Permanent | undefined;
    /**
     * Whether the permanent is still a battle-area Digimon. A permanent whose top card
     * leaves and exposes a Tamer is no longer the attacking Digimon, so the check ends
     * without a battle (Q4720, Q4723). Optional; absent => presence in play is enough.
     */
    isBattleAreaDigimon?(permanentId: string): boolean;
    /**
     * Fire the effect stack for a timing window during the check (OnSecurityCheck,
     * OnLoseSecurity). GameEngine binds this to its own resolveTiming.
     */
    fireTiming(timing: EffectTiming, info: {
        attackerPermanentId: string;
        securityInstanceId: string;
        removedFromSecuritySeat?: Seat;
    }): Promise<void>;
    /**
     * Fire the SubTrigger bus (System B) for security events. Optional so the security unit
     * tests need no change; absent => no watcher runs.
     *   - `whenSecurityRemoved`: fires when a card is removed from a player's security.
     *   - `whenCardTrashedFromSecurity`: fires after a checked card is actually moved to trash,
     *     excluding security effects that relocate it elsewhere.
     *   - `whenCheckedFaceUpSecurity`: fires when the attacker checks a card that was already
     *     face-up in the security stack (BT20-055 CAP-H-03). Carries the attacker's permanent ID
     *     so a watcher knows which Digimon did the check.
     */
    fireSubTrigger?(event: "whenSecurityRemoved" | "whenCardTrashedFromSecurity" | "whenCheckedFaceUpSecurity" | "whenSecurityBattleEnded" | "whenBattleWon", info: {
        attackerPermanentId: string;
        securityInstanceId: string;
        removedFromSecuritySeat?: Seat;
        trashedFromSecurityInstanceIds?: string[];
        subjectPermanentId?: string;
    }): Promise<void>;
    /** Capture all simultaneous check/removal triggers; activate after the immediate [Security] effect. */
    prepareCheckTriggers?(info: {
        attackerPermanentId: string;
        securityInstanceId: string;
        defenderSeat: Seat;
        wasAlreadyFaceUp: boolean;
    }): () => Promise<void>;
    /**
     * Resolve the revealed card's [Security] effect, if any. Returns true when a
     * security effect existed and was resolved. A Digimon still battles afterward unless
     * that effect relocated it into an area. `attackerPermanentId`
     * identifies the attacking permanent so a security-effect disable attached to it
     * (DisableSecurityEffect) can skip the effect while still trashing the card (KB Q886).
     */
    resolveSecurityEffect(card: CardInstance, attackerPermanentId: string, wasFaceUp?: boolean): Promise<boolean>;
    /**
     * Whether the revealed card carries a [Security] effect that would activate now — the
     * same lookup `resolveSecurityEffect` performs, without resolving anything. Published as
     * the `hasSecurityEffect` hint on `securityRevealed` so the client can dock the card at
     * the side of the screen for the whole resolution, the way the reference client does.
     * Optional so the security unit tests need no change; absent => no hint is emitted.
     */
    hasSecurityEffect?(card: CardInstance, attackerPermanentId: string, wasFaceUp?: boolean): boolean;
    /** currentDP of a field permanent (for the battle compare). */
    dpOf(permanentId: string): number;
    /** The revealed security Digimon's DP (CardDefinition.dp). */
    securityCardDp(card: CardInstance): number;
    /** Is the revealed card a Digimon (core: kind Digimon/DigiEgg, faceUp)? */
    isDigimon(card: CardInstance): boolean;
    /**
     * Delete the given field permanents (fires WhenPermanentWouldBeDeleted /
     * OnDestroyedAnyone inside). GameEngine binds this to the real deletePermanent.
     */
    deletePermanents(permanentIds: string[], afterMovement?: (deletedPermanentIds: readonly string[]) => void): Promise<void>;
    /**
     * Whether a permanent has a continuous keyword (e.g. ＜Jamming＞). Optional so
     * the security unit tests need no change; absent => keyword(s) not checked.
     */
    hasKeyword?(permanentId: string, keyword: string): boolean;
    /**
     * Whether a permanent currently carries a continuous restriction — used for the
     * "can't be deleted in battle" grant, which KB LM-003 Q3991 confirms also spares the
     * attacker from a Security Digimon battle. Optional so the security unit tests need no
     * change; absent => the restriction is not checked.
     */
    hasRestriction?(permanentId: string, restriction: "beDeletedInBattle"): boolean;
    settleAfterCheck?(): Promise<void>;
}
/**
 * Run a security check triggered by a successful player-directed attack.
 *
 * @param defenderSeat the seat whose security is being checked (the attacked player)
 * @param attacker     the attacking permanent
 * @param reason       what opened the check: `"attack"` (a successful player-directed
 *                     attack) or `"piercing"`. Only `"attack"` can win the game on empty
 *                     security — see below.
 * @returns nothing; mutates GameState (security/trash zones) and may end the game
 */
export declare function runSecurityCheck(state: GameState, emit: (event: ServerEvent) => void, win: WinCheck, deps: SecurityCheckDeps, defenderSeat: Seat, attacker: SecurityCheckAttacker, reason?: SecurityCheckReason, options?: SecurityCheckOptions): Promise<void>;
//# sourceMappingURL=securityCheck.d.ts.map