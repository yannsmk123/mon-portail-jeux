import type { Permanent, PreventionKeyword, Seat, ZoneRef } from "@aegis/shared";
import type { EffectContext, RemovalCause } from "./EffectContext.js";
import type { ReplacementId, ReplacementSubscription, SubTriggerRegistry } from "./subtriggers.js";
/** The affected player's plan for simultaneous leave reactions. */
export interface OrderedReplacements {
    order: ReplacementSubscription[];
    /** Preset yes/no answers by replacement id, for the reactions the player set one on. */
    presetAnswers?: ReadonlyMap<ReplacementId, boolean>;
}
/**
 * The narrow seam the leave-prevention consult needs from its host engine
 * (subsystem: delayed-and-rule-effects). Kept tiny so the consult can be unit-tested
 * against a fake without standing up a whole GameEngine.
 */
export interface LeavePreventionHost {
    subTriggers: SubTriggerRegistry;
    /** Live keyword reactions use the same ordering and reentry guards as authored effects. */
    keywordReplacements?(permanentIds: string[]): ReplacementSubscription[];
    keywordPreventionReplacements?(permanentIds: string[], interruptsEffect: boolean): ReplacementSubscription[];
    /** The live permanent for an id (undefined when it already left). */
    permanentById(permanentId: string): Permanent | undefined;
    /** Build the reaction's EffectContext for a source permanent (with the leaving id in trigger). */
    buildContext(sourcePermanent: Permanent, leavingPermanentId: string): EffectContext;
    buildInstanceContext?(sourceInstanceId: string, leavingPermanentId: string): EffectContext | undefined;
    /** The active turn seat — the default resolving controller for an effect-driven removal. */
    turnSeat: Seat;
    /** Whether a once-per-turn prevention key has already fired this turn (resets each turn). */
    oncePerTurnFired?(key: string): boolean;
    /** Record that a once-per-turn prevention key fired this turn. */
    markOncePerTurnFired?(key: string): void;
    /**
     * Resolve an "instead" body as its own announced effect resolution (see
     * `resolveLeaveReplacementBody`), so each reaction reaches the players as a separate effect.
     */
    resolveInsteadBody?<T>(replacement: ReplacementSubscription, ctx: EffectContext, body: () => Promise<T>): Promise<T>;
    resolvePreventBody?<T>(body: () => Promise<T>): Promise<T>;
    /** Let a player order their own simultaneous non-preventing and preventing leave reactions. */
    orderReplacements?(replacements: ReplacementSubscription[], seat: Seat): Promise<OrderedReplacements>;
    /**
     * Announce a keyword prevention that paid and succeeded. Only the keyword reactions carry an
     * `activationIdentity`, and only they need this: an authored card's replacement already
     * narrates itself through its own effect events.
     */
    keywordPrevented?(activationIdentity: string | undefined, sourcePermanentId: string | undefined, sourceCardId: string | undefined, savedPermanentId: string, preventionKeyword: PreventionKeyword | undefined): void;
}
/**
 * Consult active "prevent"/"instead" leave/delete replacements for the permanents about to be
 * removed (the D_leave_area_prevent family). For each leaving permanent:
 *
 * - "instead" reactions (＜Decode＞, BT20-091's "you may play 1 [Omekamon]") gate on
 *   `causeAllows` + `appliesTo` (+ `oncePerTurnKey`) and run `apply`. Side-effect-only reactions
 *   let the leave continue; true relocation replacements add the permanent to the returned set.
 * - "prevent" reactions then run in order: each must (a) allow the removal CAUSE (a "by an
 *   opponent's effect" reaction must not fire on the controller's own deletion; "other than by
 *   battle" must not fire on combat), (b) PROTECT that permanent (self-reaction => only its own
 *   source; a filtered reaction => any matching permanent), and (c) successfully run its
 *   preventCheck (prompt + pay the all-or-nothing cost). Each eligible prevention may pay its
 *   own cost for the same leave event; once-per-turn and re-entry keys still gate reactivation.
 *
 * When both modes apply, the affected player orders the reactions. Returns the subset whose
 * original removal was prevented or superseded by a true relocation replacement.
 *
 * `affectsAll` reactions ("they don't leave") pay once and then save every matching permanent
 * in the same consult; `affectsAll:false` ("1 of those doesn't leave") pays per saved
 * permanent. The shared `reentryGuard` suppresses only the replacement already resolving, so a
 * prevention cost that deletes another protected permanent may activate that other permanent's
 * distinct immediate effect while the original cannot recursively reactivate (BT11-040 Q2074).
 */
export declare function consultLeavePrevention(host: LeavePreventionHost, permanentIds: string[], cause: RemovalCause, resolvingSeat: Seat | undefined, opts: {
    isBounce?: boolean;
    /** Actual movement destination, separate from the removal's cause. */
    destination?: ZoneRef;
    /** DigiXros/material declarations are player actions, not an effect owned by the player. */
    playerAction?: boolean;
    /** DigiXros material relocation is a player action that bypasses "other than DigiXros" clauses. */
    isDigiXros?: boolean;
    /**
     * Run only the "instead" (side-effect) replacements and offer no prevention. Used after a
     * keyword prevention (＜Barrier＞) already stopped the leave: preventing it does not cancel
     * the same event's sibling replacement, which is still offered (KB Q6250).
     */
    insteadOnly?: boolean;
    keywordPreventions?: {
        interruptsEffect: boolean;
    };
    holdTriggered?: boolean;
    holdCardTriggered?: boolean;
    reentryGuard: {
        activeReplacementKeys: Set<string>;
    };
}): Promise<Set<string>>;
//# sourceMappingURL=leavePrevention.d.ts.map