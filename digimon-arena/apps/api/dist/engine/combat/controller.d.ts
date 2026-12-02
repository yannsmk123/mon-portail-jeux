import type { CombatControllerState } from "#api/engine/combat/CombatControllerState";
import { type Permanent, type Seat, type AttackTarget } from "@aegis/shared";
import type { GameStateAccess } from "../state/access.js";
import type { CombatHooks } from "./types.js";
export type { CombatHooks, CombatTrigger } from "./types.js";
/**
 * The attack lifecycle + block window (subsystem: attack-and-block).
 *
 * source coroutine state machine (Attack -> Counter -> Block -> Battle -> End ->
 * CleanUp; documented behavior) becomes one linear `async` resolveAttack;
 * anywhere the original blocked a coroutine waiting on the defender to pick a
 * blocker, the TS version `await`s a block-window promise resolved by an incoming
 * declareBlock / declineBlock intent (ARCHITECTURE.md section 5; API-CONTRACT.md
 * section 6 "Attack into security").
 *
 * All presentation is stripped. The Digimon-vs-Digimon DP
 * battle is delegated to the pure resolver in resolve.ts; the player-directed
 * (security) case is handed off to the security-and-win-check subsystem via the
 * injected `checkSecurity` hook — this module does not own security resolution
 * (it only opens the door and lets that subsystem flip/resolve/declare).
 *
 * Effect timings (When Attacking, OnBlock, end-of-attack) fire through the
 * injected `fireTiming` seam so this module does not depend on the
 * effect-stack-resolution subsystem; until that lands the seam is a no-op and the
 * narration events below are the visible record of combat.
 */
export declare class CombatController {
    private readonly access;
    private readonly hooks;
    private readonly battles;
    /** Only the innermost active field battle contributes battle-conditional passive effects. */
    battleOpponentOf(permanentId: string): Permanent | undefined;
    private attackSequence;
    private openWindow;
    private resolving;
    /**
     * The in-flight attack's mutable attacker/target, exposed so an effect resolving at
     * an attack timing (When Attacking, Counter) can REDIRECT it before the defender is
     * locked in (`redirectTarget`). Undefined when no attack is resolving.
     */
    private currentAttack;
    /**
     * Set by {@link endAttack} when an effect (e.g. BT23-069) ends the in-flight attack: the
     * flow skips the block window and battle and transitions straight to end-of-attack
     * (AttackProcess.EndAttack). Reset by `cleanup`.
     */
    private endRequested;
    /**
     * The in-flight attack's End of Attack trigger, cleared once that timing arrives so an
     * effect resolving at End of Attack cannot queue it a second time.
     */
    private pendingEndOfAttackTrigger;
    /** Withdraws the End of Attack timing {@link endAttack} queued, if it has not activated yet. */
    private withdrawDeferredEndOfAttack;
    /** Attack activity bookkeeping; prior attacks do not forbid a new declaration. */
    private attackHistory;
    private settlementDepth;
    /** Active ＜Alliance＞ decision window. */
    private allianceDecision;
    /** Active ＜Evade＞ decision window. */
    private evadeDecision;
    /** Active ＜Barrier＞ decision window. */
    private barrierDecision;
    /** Active §11-3 Counter Timing window. */
    private counterWindow;
    /** Battle completion payload held until the outer attack reaches cleanup. */
    private completedCombat;
    /**
     * Take the held battle-completion payload and clear it. Reading the field directly from
     * `resolveAttack` is not enough: that method clears the field on entry, so the compiler's
     * control-flow analysis narrows every later read to `undefined` and cannot see that the
     * intervening battle resolution repopulated it.
     */
    private takeCompletedCombat;
    /**
     * [Counter] effects activated so far THIS attack (§11-3-2 caps it at 1). Reset by
     * `cleanup` at the end of every attack.
     */
    private counterActivationsThisAttack;
    constructor(access: GameStateAccess, hooks: CombatHooks);
    get attackedThisTurn(): Set<string>;
    appendContinuousRecomputeContext(key: unknown[]): void;
    getRuntimeState(): CombatControllerState;
    restoreRuntimeState(state: unknown): void;
    private assertSnapshotBoundary;
    private hasKeyword;
    /**
     * Mirror the open prompt into synchronized state, so a client that missed the broadcast
     * (a socket down at send time is never redelivered a channel message) still learns the
     * window is open from its next state sync. Cleared by {@link clearMirroredWindow}.
     */
    private mirrorWindow;
    /** Drop the mirror, but only when it still describes the window that just closed. */
    private clearMirroredWindow;
    private effectiveKindsOf;
    /**
     * Resolve whatever prompt is currently parked to its safe default, as the backstop for a
     * player who never answers (a connection lost beyond the reconnect grace window would
     * otherwise wedge the match for both seats). Returns whether a window was actually closed.
     *
     * The defaults are the ones a player declining costs nothing for: pass the block (unless
     * ＜Collision＞ forces it, where the first eligible blocker is taken), pass the Counter
     * window, pass Alliance, and decline Evade / Barrier.
     */
    expireOpenWindow(): boolean;
    /** Silently release parked responses after a terminal outcome. */
    cancel(): void;
    /** True while an attack is mid-resolution (source AttackProcess.IsAttacking). */
    get isAttacking(): boolean;
    /** The attacker permanent id of the in-flight attack, if any (for effect-driven redirect). */
    get currentAttackerId(): string | undefined;
    get currentAttackTarget(): AttackTarget | undefined;
    /** Unsuspending after an attack makes the Digimon eligible to declare another attack. */
    resetAttackEligibility(permanentId: string): void;
    /**
     * Tell the client that a keyword paid to prevent `saved`'s deletion. These keywords resolve
     * through a plain decision and then a silent board change, so without this the viewer sees
     * only the cost card leaving and a battle that quietly failed.
     */
    private permanentSource;
    private emitDeletionPrevented;
    /**
     * Redirect the in-flight attack onto `target` (a Counter/When-Attacking effect
     * changing who is attacked). Mutates the resolving attack's target so the upcoming
     * block-window / battle resolution uses it (Comprehensive Rules §11-2-7-2: the
     * attack target may switch). A no-op when no attack is resolving. Re-narrates via
     * `attackDeclared` (the new target) so the client log reflects the switch; the event
     * carries `redirected` so the client re-aims the open attack rather than narrating a
     * second declaration.
     */
    redirectTarget(target: AttackTarget): boolean;
    /**
     * End the in-flight attack (BT23-069 "end that attack"): the upcoming block-window /
     * battle resolution is skipped and the flow transitions to end-of-attack. The attack
     * does NOT succeed (no block/counter/battle). A no-op when no attack is resolving.
     * Comprehensive Rules: this changes the TIMING, not the attacking Digimon (KB Q5340).
     */
    endAttack(): boolean;
    private fireEndOfAttack;
    /** True while the defending seat may declare/decline a block. */
    get hasOpenBlockWindow(): boolean;
    /** The seat that must answer the open block window, if any. */
    get blockingSeat(): Seat | undefined;
    /** The attacking permanent id of the open block window, if any. */
    get attackingPermanentId(): string | undefined;
    /** True while an ＜Alliance＞ decision window is open. */
    get hasOpenAllianceDecision(): boolean;
    /** The seat that must answer the open Alliance decision, if any. */
    get allianceDecisionSeat(): Seat | undefined;
    /** The permanent id the Alliance decision is for, if any. */
    get allianceDecisionPermanentId(): string | undefined;
    /** The eligible ally ids for the open Alliance decision, if any. */
    get allianceDecisionEligibleAllyIds(): Set<string> | undefined;
    /** True while an ＜Evade＞ decision window is open. */
    get hasOpenEvadeDecision(): boolean;
    /** The permanent id the Evade decision is for, if any. */
    get evadeDecisionPermanentId(): string | undefined;
    /** True while a ＜Barrier＞ decision window is open. */
    get hasOpenBarrierDecision(): boolean;
    /** The permanent id the Barrier decision is for, if any. */
    get barrierDecisionPermanentId(): string | undefined;
    /** True while a §11-3 Counter Timing window is open. */
    get hasOpenCounterWindow(): boolean;
    /** The defending seat that must answer the open Counter Timing window, if any. */
    get counterWindowSeat(): Seat | undefined;
    /** The attacking permanent id of the open Counter Timing window, if any. */
    get counterWindowAttackerPermanentId(): string | undefined;
    /** How many more [Counter] effects may be activated THIS attack (§11-3-2 caps it at 1). */
    get counterActivationsRemaining(): number;
    /**
     * Run a full attack to completion. The caller (the attack action) has already
     * validated legality. Phases mirror AttackProcess.Attack -> ProcessNextState:
     *   1. suspend the attacker (unless withoutTap) and fire When Attacking,
     *   2. open the §11-3 Counter Timing window: the defending seat may activate at
     *      most 1 [Counter] effect for this attack,
     *   3. open the block window; if a blocker is declared, switch the defender onto
     *      it (suspend it, fire OnBlock),
     *   4. resolve combat: vs a Digimon -> DP battle (delete loser/both on a tie);
     *      vs the player -> security-and-win-check hand-off,
     *   5. fire end-of-attack, then clean up.
     */
    resolveAttack(attackerSeat: Seat, attacker: Permanent, target: AttackTarget, opts?: {
        withoutTap?: boolean;
        attackMechanic?: string;
        /** Resolve an attack-cost payload after attack declaration and before declaration-triggered effects. */
        afterAttackDeclaration?: () => Promise<void>;
        afterAttackTriggers?: () => Promise<void>;
        drainTimingWindow?: (options?: {
            retireUnactivatable?: boolean;
        }) => Promise<void>;
        /**
         * Wrap the Counter Timing -> End of Attack steps. An effect-directed attack supplies this
         * to pause the effect body that ordered the attack, so triggers arising in those steps
         * resolve as their own windows instead of being parked as nested pending effects (§11-1).
         */
        runAttackSteps?: (body: () => Promise<void>) => Promise<void>;
        /**
         * Flush effects an attack step deferred, at the boundary between two steps. Battle
         * deletions park their [On Deletion] windows behind the ordering effect's still-open
         * window token, and §11-1-4 puts them before End of Attack.
         */
        settleBetweenSteps?: () => Promise<void>;
    }): Promise<void>;
    /**
     * Resolve an open block window. Called by the GameEngine when a declareBlock or
     * declineBlock intent arrives from the defending seat (`blockerPermanentId`
     * undefined => decline). Returns whether the response was accepted (a window was
     * open for this seat and the choice was legal); the engine maps a false return to
     * a rejected intent.
     */
    resolveBlock(seat: Seat, blockerPermanentId: string | undefined): boolean;
    /**
     * Resolve an open ＜Alliance＞ decision. `allyPermanentId` is the
     * chosen ally, or undefined to pass.
     */
    resolveAlliance(seat: Seat, allyPermanentId: string | undefined): boolean;
    /**
     * Resolve an open ＜Evade＞ decision. `accept: true` suspends the permanent to
     * prevent deletion; `false` lets it be deleted.
     */
    resolveEvade(seat: Seat, permanentId: string, accept: boolean): boolean;
    /**
     * Resolve an open ＜Barrier＞ decision. `accept: true` trashes top security to
     * prevent deletion; `false` lets it be deleted.
     */
    resolveBarrier(seat: Seat, permanentId: string, accept: boolean): boolean;
    /**
     * Pass the open §11-3 Counter Timing window without activating a [Counter]
     * effect. Called by the `respondCounter` intent handler when the response has
     * no chosen source.
     */
    resolveCounterPass(seat: Seat): boolean;
    /**
     * Close the open §11-3 Counter Timing window AFTER the intent handler has
     * already run the chosen [Counter] effect's body, registering the §11-3-2 cap
     * (1 activated [Counter] effect per attack). The window doesn't reopen for a
     * second choice — the cap is spent.
     */
    resolveCounterActivated(seat: Seat): boolean;
    private currentDefender;
    /**
     * source guards `AttackingPermanent.TopCard == null || !IsDigimon` at every
     * state transition (documented behavior 325, 386, 410): if the attacker has
     * left play or stopped being a Digimon mid-resolution, skip straight to end.
     */
    private attackerStillValid;
    /**
     * Whether the attack's target is still resolvable at battle-resolution time. A
     * player target is always valid; a permanent target is valid only if that
     * permanent is still around. Mirrors {@link attackerStillValid} on the defender
     * side: Comprehensive Rules §11-2-6 — if the attack target Digimon is removed
     * during an attack (deleted/bounced by a When-Attacking effect or during the
     * block window), it REMAINS the attack target and the attack fails, rather than
     * being reinterpreted as a player-directed attack.
     */
    private defenderStillValid;
    /**
     * Open the block window and await the defending seat's response. When no
     * eligible blocker exists, resolve immediately with null (no round trip),
     * mirroring the source guard that only prompts when >= 1 blocker is available
     * (documented behavior). `blockWindowOpened` is a protocol promise that a real
     * response is pending, so an empty candidate set must not publish it.
     */
    private runBlockWindow;
    /**
     * Open an ＜Alliance＞ decision window: ask `seat` to choose an
     * ally to suspend from `eligibleAllyIds`. Resolves immediately with null when
     * no eligible allies exist.
     */
    private runAllianceDecision;
    /** Unsuspended other Digimon `attackerPermanentId`'s controller could suspend for ＜Alliance＞. */
    private allianceAllyIds;
    /**
     * ＜Raid＞ (§16-23): when this Digimon attacks, you may switch the attack target onto the
     * opponent's UNSUSPENDED Digimon with the highest DP (§16-23-4: the attacker's controller
     * picks among any tied for highest). The trigger is fixed at declaration, but the keyword
     * must still be there when it resolves: an attacker that lost it meanwhile (for example by
     * app fusing into a card without it) cannot activate it (Q5444).
     */
    canResolveRaid(attackerPermanentId: string): boolean;
    /** True when ＜Raid＞ resolving now could switch the attack target. */
    hasRaidTarget(attackerPermanentId: string): boolean;
    private raidTargets;
    /**
     * Resolve ＜Raid＞ from the combined [When Attacking] window or the legacy inline step.
     * `presetAnswer` is the Yes/No the controller set in the effect order: No skips the
     * redirect, and Yes skips the prompt when only one Digimon ties for the highest DP.
     */
    resolveRaidEffect(attackerPermanentId: string, presetAnswer?: boolean): Promise<void>;
    /** Whether an ＜Alliance＞ instance still has a suspendable ally, re-read from live state. */
    hasAllianceAlly(attackerPermanentId: string): boolean;
    /**
     * Resolve ONE ＜Alliance＞ instance from the combined [When Attacking] window. Allies are
     * re-read here, so an instance ordered after another one (or after a derived evolution)
     * sees the current board. The DP/security benefit it pays for is installed on the attacker
     * and is not undone by a later evolution of the suspended ally.
     */
    resolveAllianceEffect(attackerPermanentId: string, presetAnswer?: boolean): Promise<void>;
    /**
     * Open an ＜Evade＞ decision for a single permanent: ask the controller whether
     * to suspend it to prevent deletion. Public so both the combat (battle-loss) path
     * and the effect-deletion path (effects/primitives.ts `deletePermanent`) share the
     * same prompt/decision-window machinery rather than each auto-applying the keyword.
     */
    runEvadeDecision(seat: Seat, permanentId: string): Promise<boolean>;
    /**
     * Open a ＜Barrier＞ decision for a single permanent: ask the controller whether
     * to trash top security to prevent deletion. Public for the same reason as
     * {@link runEvadeDecision}.
     */
    runBarrierDecision(seat: Seat, permanentId: string): Promise<boolean>;
    /**
     * Open the §11-3 Counter Timing window and return a Promise for the caller to
     * await the defending seat's response — or `undefined` when
     * `hooks.counterEligible` reports nothing activatable, so the caller can skip
     * awaiting altogether (no round trip AND no extra microtask tick; see the call
     * site's comment). As with blocking, `counterWindowOpened` promises that a real
     * response is pending and is emitted only when at least one effect is eligible.
     */
    private runCounterWindow;
    /**
     * Suspend a permanent as part of combat and open the "when this Digimon suspends" window.
     *
     * Combat suspension bypasses the `fx.suspend` primitive (it must not be gated by a
     * "can't be suspended by effects" restriction — KB BT19-101 Q3185), which left the
     * `whenSuspended` bus silent for the most common way a Digimon suspends: attacking. A
     * generic "when any Digimon suspend" watcher must see it. KB BT17-089 puts the boundary
     * exactly here: "suspending from an attack declaration is due to the rules", so it is a
     * real suspension but NOT an effect-driven one — `whenEffectSuspends` stays unfired.
     *
     * ＜Alliance＞ and ＜Evade＞ suspend as a keyword-effect cost rather than by the rules. Alliance
     * explicitly carries its effect attribution through the dedicated call site, while Evade's
     * battle-only path remains a combat transition without an effect producer.
     */
    private suspendInCombat;
    /**
     * Open the `whenSuspended` window for a permanent {@link suspendInCombat} just suspended.
     *
     * Split from the suspension itself because awaiting a watcher yields control: firing
     * inline would let an armed effect run BETWEEN a keyword's cost and its benefit — ＜Alliance＞
     * suspends the ally and only then adds its DP, and those two are one atomic effect (§16-24).
     * Each call site fires once its own step is complete.
     */
    private fireSuspended;
    private switchDefenderToBlocker;
    /**
     * Attacker vs. defender Digimon: compare currentDP and delete the loser(s).
     * Source IBattle.CompareStats/Battle (documented behavior): winner > loser
     * deletes the loser; an equal-DP tie deletes both. The pure decision lives in
     * resolve.ts; here we apply it to authoritative state and narrate.
     */
    resolveBattle(attacker: Permanent, defender: Permanent, opts?: {
        comparison?: "digivolutionCards";
    }): Promise<void>;
    private resolveDigimonBattle;
    /**
     * A "can't be deleted in battle" grant spares the loser, and so does a general "can't be
     * deleted" (Q3044). A battle has no controlling effect, so opponent-scoped and effect-only
     * entries do not apply.
     */
    private sparedFromBattleDeletion;
    private resolveBattleDeletionPreventions;
    private resolveBattleDeletionPreventionsInline;
    private resolveDigimonBattleResult;
    /**
     * Reset the attack flags (AttackProcess.Cleanup, cs:486-512). Effects scoped to
     * "until end of attack" are expired by the effect-duration subsystem; this only
     * tears down the controller's own combat state.
     */
    private cleanup;
}
//# sourceMappingURL=controller.d.ts.map