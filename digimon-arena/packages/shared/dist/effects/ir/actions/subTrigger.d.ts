import type { EffectDurationRef } from "../durations.js";
import type { Filter, Target } from "../filters/filter.js";
import type { Condition } from "../predicates/conditions.js";
import type { Action } from "./action.js";
import type { ActionBase } from "./base.js";
/**
 * Grant a triggered effect to a chosen permanent for a duration — "gains '[Start of Your Main
 * Phase] This Digimon attacks'" (CAP-C-16, BT21-077). The watcher fires through the SubTrigger
 * bus and is swept at the duration boundary. `sameTarget` on the target reuses the preceding
 * action's permanent(s).
 */
/**
 * A delayed/triggered sub-effect: "When X, <effect>". `when` describes the future event that
 * arms it; `actions` run when it fires. The sub-trigger subsystem subscribes these to the bus.
 */
export type SubTriggerEvent = "whenAttacking" | "whenAttackTargetSwitched" | "whenOpponentAttacks" | "whenBlocked" | "whenBlockerActivated" | "whenSuspended" | "whenUnsuspended" | "whenDeletesInBattle" | "whenOneOfYoursDigivolves" | "whenAnyDigivolves" | "whenHatch" | "onDeletionOf" | "whenSecurityRemoved" | "whenEffectRemovesFromSecurity" | "whenCardTrashedFromSecurity" | "whenEffectTrashesFromSecurity" | "whenAddSecurity" | "onAddDigivolutionCards" | "whenPlayed" | "whenOptionPlayed" | "whenOptionInBattleAreaTrashed" | "whenLeavesPlay" | "whenLinked" | "whenLinkTrashed" | "whenDigimonTopTrashed" | "whenDigivolutionTrashed" | "whenOptionUsed" | "onDigivolutionCardDiscarded" | "onDigivolutionCardsDiscardedBatch" | "onDigiBurstCardDiscarded" | "onDigivolutionCardReturnToDeckBottom" | "onDiscardLibrary" | "startOfYourMainPhase" | "endOfTurn" | "whenTrashedFromDigivolutionCards" | "whenEffectSuspends" | "whenEffectTrashes" | "whenOpponentDraws" | "whenCardAddedToSecurity" | "opponentAddsSecurityToHand" | "whenCardPlacedInDigivolution" | "whenMovedFromBreeding" | "whenOpponentMovedFromBreeding" | "whenBattleWon" | "whenSecurityBattleEnded" | "whenHandCardTrashed" | "whenHandTrashed" | "whenTrashedFromSecurity" | "whenTrashedFromHand" | "whenEffectAddsToHand" | "whenEffectAddsToDeck" | "whenDigimonReturnsToHand" | "whenEffectAddsToOpponentHand" | "whenCardReturnsFromTrashToHand" | "whenCardReturnsFromTrashToDeck" | "whenDigimonWouldLeave" | "wouldBeReturned" | "whenTrashedByEffect" | "whenTrashedFromDeck" | "whenCheckedFaceUpSecurity" | "raw" | "whenFaceUpCardsAddedToOpponentSecurity";
export interface SubTriggerAction extends ActionBase {
    kind: "SubTrigger";
    event: SubTriggerEvent;
    /** Restrict a leave-play watcher by the cause of the departure. */
    leaveCause?: "opponentEffect" | "byOpponentEffect" | "otherThanYourEffect" | "byEffect" | "byBattle" | "otherThanBattle" | "any";
    /** For whenHandTrashed, select whose hand must have been trashed. Defaults to mine. */
    handTrashedController?: "mine" | "opponent";
    /**
     * The printed turn window of the clause that installed this watcher: a `[Your Turn]` watcher
     * fires only while its owner is the turn player, an `[Opponent's Turn]` one only on the other
     * turn. Stamped from the effect's trigger at registration; `[All Turns]` leaves it absent.
     */
    turnScope?: "yourTurn" | "opponentsTurn";
    /**
     * Keep the watcher at activating-player scope instead of anchoring it to the source permanent,
     * so it still affects permanents entering later after the source leaves play (BT10-016 Q1945).
     * Requires `duration` to give the retained context an expiry.
     */
    playerScoped?: boolean;
    /** Defaults to the source. */
    on?: Target;
    /**
     * For onDeletionOf / onAddDigivolutionCards: which cards' event arms the trigger ("your Tokens
     * or Digimon with the [Puppet] trait is deleted"). Only a matching card fires the sub-effect.
     */
    sourceFilter?: Filter;
    /** For digivolution watchers: filter the Digimon being digivolved into (not the source Digimon). */
    digivolveIntoFilter?: Filter;
    /** Require the evolution's base to be a Tamer, rather than a Digimon carrying a Tamer. */
    requireDigivolvedFromTamer?: boolean;
    /** Restrict the permanent hosting this watcher to a live board filter. */
    hostFilter?: Filter;
    /** Do not fire if the watcher host is in the same simultaneous deletion batch. */
    notSimultaneous?: boolean;
    /**
     * For onAddDigivolutionCards, filters the cards just placed under the subject. At least one
     * added card must match for the watcher to fire.
     */
    addedDigivolutionCardFilter?: Filter;
    /** Require the newly added digivolution cards to have been placed at this stack position. */
    addedDigivolutionCardsPosition?: "top" | "bottom";
    /** Require the event to be the source Digimon's former top card moving to its stack bottom. */
    requirePlacedOwnTopAtStackBottom?: boolean;
    /** For whenLinked, at least one card newly linked by this event must match. */
    linkedCardFilter?: Filter;
    /** Restrict the card whose effect produced the event ("by [Rasenmon]'s effect"). */
    effectSourceFilter?: Filter;
    /** Restrict an event to the resolving keyword that caused it, including granted or inherited abilities. */
    bySourceKeyword?: string;
    /** Require the triggering event to carry effect attribution. */
    requireByEffect?: boolean;
    /** Do not fire when this card's own effect caused the deck trash (EX2-039). */
    excludeSelfEffect?: boolean;
    /**
     * Fire-TIME gate on the event payload (TriggerInfo) rather than a battle-area subject, for
     * events gated on the event data itself. whenAddSecurity uses it for "your security" plus the
     * [Zaxon]/[Royal Base] check on the just-added cards (BT23-083). The whole body is skipped when
     * it fails, so the body's mandatory tail never runs on an off-gate event.
     */
    fireCondition?: Condition;
    /**
     * Processing condition of the watcher body ("When X, if Y, ...", CR 15-6-1). Unlike
     * `fireCondition`, a false value never stops the watcher from triggering: it stays pending and
     * activates only if the condition holds when it would activate (CR 15-8-3-9-2), for example
     * after a simultaneous effect resolved first changes the board.
     */
    activationCondition?: Condition;
    /** For whenDigivolutionTrashed, require that the trashed card was the stack's top card. */
    requireTrashedDigivolutionCardWasTop?: boolean;
    /** For a discard batch, require at least one card that was face down before it was trashed. */
    requireFaceDownDigivolutionCardTrashed?: boolean;
    /**
     * Controller scope of the EFFECT that drove the event, for events carrying an acting-effect
     * seat (currently whenEffectSuspends). Absent lets ANY effect's suspension fire it.
     */
    bySourceController?: "mine" | "opponent";
    actions: Action[];
    /**
     * Lifecycle of a GRANTED watcher installed on a chosen permanent: `untilOpponentTurnEnd`
     * clears it at the watched permanent's owner's turn end. Absent persists until the anchor
     * leaves the field.
     */
    duration?: EffectDurationRef;
    /** Original prose, for diagnostics and unsupported routing. Absent on hand-authored IR. */
    raw?: string;
    /** The printed clause this watcher implements, matched at registration; shown to players, never used for prompts or identity. */
    printedClause?: string;
    /** Internal text before recursive compilation. */
    _innerText?: string;
    triggerFilter?: Filter;
    /**
     * When several permanents satisfy the event at once, the controller picks ONE to drive the
     * body — for BT19-099 ＜Delay＞ the chosen leaving Digimon is the cost reference for
     * `relativeToLeavingDigimon`. The runtime already fires per-leaving-permanent, so this
     * single-subject default matches the field.
     */
    pickOne?: boolean;
    /**
     * Fire at most once per trigger-timing window even when several matching events land together
     * (KB Q2814, BT2-053: "triggers only once even when multiple same-named Digimon are played").
     * Implemented by skipping later fires sharing an `effectKey + timingId`.
     */
    oncePerTiming?: boolean;
    /** Stable key synthesized for a containing `[Once Per Turn]` continuous watcher. */
    oncePerTurnKey?: string;
    /**
     * One-shot: unsubscribe the first time the watcher actually fires, rather than persisting until
     * its anchor leaves. The "at the NEXT end of your opponent's turn" shape — EX3-069, whose KB
     * Q5722 confirms a Digimon surviving that first deletion is not deleted at later turn ends.
     */
    once?: boolean;
}
//# sourceMappingURL=subTrigger.d.ts.map