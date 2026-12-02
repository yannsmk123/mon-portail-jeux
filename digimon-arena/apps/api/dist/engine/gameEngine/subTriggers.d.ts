import { type SubTriggerSubscription, type SubTriggerTurnLedger } from "../effects/subtriggers.js";
import type { CardSource } from "../effects/CardSource.js";
import type { CollectedEffect } from "../effects/collect.js";
import type { DiscardedStackSourceProof, EffectContext, TriggerInfo, SubTriggerEventName, SubTriggerSourceScope } from "../effects/EffectContext.js";
import { type ArmedSubTrigger } from "./subTriggerIdentity.js";
import type { GameEngine } from "../GameEngine.js";
/**
 * @param sourceScope Restricts the fire to the event subject's own "when this Digimon is
 *   deleted" clauses (`selfSourceOnly`) or to every other watcher (`excludeSelfSource`).
 *   Omitted => every armed watcher runs, which is what all callers but the deletion seam want.
 */
export declare function fireSubTrigger(engine: GameEngine, event: SubTriggerEventName, payload?: TriggerInfo, sourceScope?: SubTriggerSourceScope): Promise<void>;
/**
 * Capture the watchers armed when an event occurs, then return a deferred activation.
 * This is distinct from a nested timing deferral: combat deliberately resolves its
 * System-A [When Attacking] window before the System-B watcher bus, but both systems
 * observe the same attack declaration. A watcher installed by an earlier System-A
 * effect therefore must not retroactively join that declaration (BT24-078/Q5775).
 */
export declare function prepareSubTrigger(engine: GameEngine, event: SubTriggerEventName, payload: TriggerInfo): () => Promise<void>;
/** CR 9-1-9 / Q5422: use triggers before Main, but activation waits for its routing. */
export declare function prepareOptionUsed(engine: GameEngine, usedInstanceId: string, usedOptionCost?: number): () => Promise<void>;
/**
 * One rule process can give several permanents the same event at once (CR §6-2: the unsuspend
 * phase flips them all simultaneously), while the bus publishes it one subject at a time. A
 * [Once Per Turn] watcher that more than one of those subjects satisfies still activates only
 * once, and its controller chooses which of those Digimon it affects (KB Q3328). Fire each such
 * watcher once over every subject it matches, so `sourceRef: "triggerSubject"` offers the whole
 * group; the per-subject publications that follow then find its turn budget spent.
 */
export declare function fireOncePerTurnWatchersOverSimultaneousSubjects(engine: GameEngine, event: SubTriggerEventName, subjectIds: readonly string[], payloadFor: (subjectId: string) => TriggerInfo): Promise<void>;
/**
 * Arm an event's watchers now and activate them later, after windows that may remove the
 * event's subject. The subject's identity was settled when the event happened, so `matches`
 * is not re-read; the watcher's own source must still be present, and `canFire` is re-checked
 * when it activates (Q2670: the Digimon moved from breeding may already be deleted at 0 DP).
 */
export declare function prepareSubjectFrozenSubTrigger(engine: GameEngine, event: SubTriggerEventName, payload: TriggerInfo): () => Promise<void>;
/**
 * Capture a SubTrigger's eligibility at the event boundary and defer only its activation.
 *
 * Battle deletion has a small but important ordering seam: the losing permanent must leave
 * the field before continuous effects are refreshed (so a conditional ＜Piercing＞ can become
 * active), while the battle's `whenBattleWon`/`onDeletionOf` reactions must not be allowed to
 * mutate that refreshed state before Piercing is captured. The ordinary `prepareSubTrigger`
 * path intentionally re-checks `matches`/`canFire` when its callback runs; that is correct for
 * attack watchers, but would make a deletion watcher observe the post-removal board. This
 * variant freezes those two event predicates and the source context immediately, then runs
 * the already-armed body later.
 *
 * The cloned subscription clears only the live predicates. It retains the original id and all
 * lifecycle/once fields, so `fireSnapshot` still enforces once-per-turn and once-per-timing
 * ledgers, while the bound context allows a watcher whose source was just deleted to resolve.
 */
export declare function prepareFrozenSubTrigger(engine: GameEngine, event: SubTriggerEventName, payload: TriggerInfo): (options?: {
    deferIntoDeletionWindow?: boolean;
}) => Promise<void>;
/**
 * The watchers in `subs` that ACTUALLY trigger for `payload`, each paired with the context
 * bound at the moment the event fired. Filters what the ordering prompt must not offer: a
 * watcher already consumed by the surrounding timing window, one whose `[Once Per Turn]`
 * ledger entry is spent, one whose anchor is gone, one whose `matches` gate rejects the
 * event, and one that could not act anyway (`canFire`, e.g. a ＜Delay＞ played this turn).
 */
export declare function armedSubTriggers(engine: GameEngine, subs: readonly SubTriggerSubscription[], payload: TriggerInfo, boundContexts?: ReadonlyMap<number, EffectContext>): ArmedSubTrigger[];
/**
 * `oncePerTurnKey` ledger: reuses the SAME per-turn UseTracker the kernel's maxPerTurn and the
 * leave-prevention "replacement" keys use, namespaced with "subtrigger" so the three ledgers
 * never collide. Resets with everything else at `ownerTurnStart` (see `clearDurations`).
 */
export declare function subTriggerTurnLedger(engine: GameEngine): SubTriggerTurnLedger;
/**
 * Resolve simultaneous watchers one at a time, letting the controller pick the next one
 * (CR §15-4: the turn player orders their own simultaneous triggers first, then the
 * opponent theirs). A lone watcher resolves without a prompt.
 */
export declare function runSubTriggersInChosenOrder(engine: GameEngine, armed: readonly ArmedSubTrigger[]): Promise<void>;
/**
 * The watchers armed for the enclosing window's event, as collected effects the resolver can
 * order against the printed ones. Each keeps its own body: the resolver builds a context from
 * the watcher's source for the ordering prompt, but the watcher runs through
 * `fireOneSubTrigger`, so its `matches` / `once` / `oncePerTiming` / `[Once Per Turn]` ledgers
 * behave exactly as they do on the SubTrigger bus.
 */
/**
 * CR §15-4-4-3/-5 at the between-windows boundary: a parked trigger whose source card is no
 * longer the same thing on the same permanent it was when the trigger was collected can no
 * longer activate. A source that was never on a permanent (a trash- or hand-resident clause,
 * or an [On Deletion] whose card is already gone) makes no residency claim and is left alone —
 * the play-cost deletion list (`pendingPlayCostDeletionEffects`) is deliberately not filtered
 * here at all, since its source was deleted to pay the cost by design (Q5131).
 */
export declare function nestedTriggerSourceStillResident(engine: GameEngine, pending: CollectedEffect): boolean;
/** Armed watchers as collected effects the resolver can order against the printed ones. */
export declare function armedAsPendingCollected(engine: GameEngine, items: readonly ArmedSubTrigger[]): CollectedEffect[];
/**
 * The parked half of an entry event (see {@link parkArmedForEnclosingWindow}). Offered to EVERY
 * resolution loop, outermost or not: unlike the enclosing window's own watchers these belong to
 * an event that already happened inside the running body, and the loop that drains them is not
 * always the outermost one (a replacement play's loop, EX11-058). A parked watcher already
 * claimed its identity, so the consumed-key filter would hide it and is not applied here.
 */
export declare function parkedEntryCollected(engine: GameEngine, excluded?: ReadonlySet<ArmedSubTrigger>): CollectedEffect[];
export declare function pendingWindowCollected(engine: GameEngine): CollectedEffect[];
/** The enclosing window's own armed watchers, without the parked or printed pending halves. */
export declare function pendingWindowWatchersCollected(engine: GameEngine, excluded?: ReadonlySet<ArmedSubTrigger>): CollectedEffect[];
/**
 * Run `fireWindows` — the timing windows for one event — with that event's SubTrigger watchers
 * folded into them, so one player orders their printed effects and their watchers in a SINGLE
 * prompt and can interleave them (CR §15-4). Mirrors the reference implementation, where a
 * digivolution stacks every triggered effect into one list and resolves it one at a time.
 *
 * Whatever the windows did not resolve fires afterwards, still ordered. By default, the trailing
 * bus also sees subscriptions installed during the windows; event seams that snapshot watchers
 * at trigger time pass `onlyInitiallyArmed` to exclude those later subscriptions.
 */
export declare function withPendingSubTriggers(engine: GameEngine, events: readonly SubTriggerEventName[], payload: TriggerInfo | undefined, fireWindows: () => Promise<void>, opts?: {
    busTrigger?: () => TriggerInfo | undefined;
    onlyInitiallyArmed?: boolean;
    /**
     * True when engine event's OWN printed effects were parked for the enclosing window
     * instead of resolving here (see {@link shouldDeferNestedTiming}). The watchers armed by
     * the SAME event are simultaneous with those printed effects (CR §15-4), so they must be
     * parked next to them rather than fired on the trailing bus, which would run them first.
     */
    parkArmedToEnclosingWindow?: () => boolean;
    /** Watchers armed by an earlier event of the same batch, such as a digivolution's costs. */
    alsoArmed?: readonly ArmedSubTrigger[];
}): Promise<void>;
/**
 * Hand watchers armed by one event to the window that is holding that event's printed
 * effects, so both halves stay simultaneous and the turn player orders them together
 * (CR §15-4). They keep the `occurrence` captured when they were armed, so their shared
 * `[Once Per Turn]` budget stays keyed to their own event rather than to whichever window
 * ends up resolving them. Each is claimed as consumed on the way in: the same event is
 * republished by the play seam's trailing bus, which would otherwise arm a second copy for
 * the same window to resolve (P-098 Q4184).
 */
export declare function parkArmedForEnclosingWindow(engine: GameEngine, armed: readonly ArmedSubTrigger[]): void;
/** Attack-declaration effects expire before Counter Timing, even with no legal outcome. */
export declare function retirePendingAttackWatchers(engine: GameEngine): void;
/**
 * Is engine armed watcher still activatable RIGHT NOW? A pending trigger whose condition stops
 * being met before it activates can no longer activate (CR §15-4-4-5): two copies of Hina
 * Kurihara EX3-065 both trigger on one digivolution, but if the first one's resolution removes
 * the evolved Digimon, the second has nothing to react to (KB Q3430). Re-checked between
 * resolutions — the SubTrigger bus gets engine for free by evaluating `matches` at fire time.
 */
export declare function subTriggerStillActivatable(engine: GameEngine, item: ArmedSubTrigger): boolean;
/**
 * Is the watcher's trigger still pending, regardless of whether its body could do anything right
 * now? A pending pool keeps a watcher only while this holds, and the resolver retires for the
 * rest of the window any effect that drops out of its pool once (CR §15-4-4-5).
 */
export declare function subTriggerStillPending(engine: GameEngine, item: ArmedSubTrigger): boolean;
/**
 * What players read for a watcher: its printed clause, else its description unless that is
 * engine bookkeeping ("whenPlayed"), in which case the card's one watcher line or a sentence
 * naming the trigger and the card.
 */
export declare function playerFacingWatcherClause(sub: SubTriggerSubscription, ctx: EffectContext): string;
/** Present a watcher to the ordering prompt as an ordinary collected effect. */
export declare function subTriggerAsCollected(engine: GameEngine, { sub, ctx, occurrence }: ArmedSubTrigger): CollectedEffect;
/**
 * Announce a watcher body as it starts, the way the effect stack announces the printed
 * effects it resolves (`resolutionDeps.onResolving`). A watcher IS a triggered effect: it can
 * stop the game to ask its controller for a choice, and the players are owed the clause that
 * asked before the wait — a security-removal reaction ("when your opponent's security stack is
 * removed from") activates mid-check, so without engine the board simply froze on the check with
 * nothing said. Watchers folded into a timing window are announced by the resolver instead, so
 * that path passes no announcer and neither announces twice.
 */
export declare function announceSubTrigger(engine: GameEngine, sub: SubTriggerSubscription, ctx: EffectContext | undefined): void | (() => void);
/**
 * Run one armed watcher. `contextAtFireTime` decides which board it sees: the immediate path
 * rebuilds the context now (so `fireSnapshot`'s own `matches` re-check can still drop a watcher
 * whose condition lapsed), while the deferred paths hand back the context bound when their
 * event happened, because their trigger has already activated (KB Q2611/Q2629).
 */
export declare function fireOneSubTrigger(engine: GameEngine, item: ArmedSubTrigger, opts?: {
    announce?: boolean;
    drainCurrentTimingWindow?: () => Promise<void>;
    presetOptionalAnswer?: boolean;
    onActivationChosen?: () => void;
    isActivationPending?: () => boolean;
}): Promise<void>;
/**
 * Anchor a watcher's context on its OWN source permanent (so its body's "engine Digimon" and
 * controller scope resolve correctly) with the event `payload` in `ctx.trigger`. Preserves the
 * exact card that installed the watcher: for an inherited effect whose source card is later
 * trashed from the host's stack, the body still means "engine card", not the host's current top
 * card. Returns undefined — skipping the watcher — when its anchor has left the field (the
 * subscription should already have been dropped on leave; guard defensively) or when the
 * breeding-area rule hides the event's subject from it.
 */
export declare function buildSubTriggerContext(engine: GameEngine, sub: SubTriggerSubscription, payload: TriggerInfo): EffectContext | undefined;
/**
 * Preserve the placement proof for an inherited source that was just discarded from a live
 * host. The normal inherited placement guard intentionally rejects an off-field source; these
 * three discard events are the only seams that carry an exact stack-card identity after the
 * move. Enrich only the bound context (never the shared payload) and require the card to be in
 * trash and the event subject to be the anchored host, so a returned/unrelated card cannot be
 * resurrected as an inherited effect.
 */
export declare function discardedStackSourceContextPayload(engine: GameEngine, sub: SubTriggerSubscription, payload: TriggerInfo): {
    payload: TriggerInfo;
    proof: DiscardedStackSourceProof;
} | undefined;
export declare function buildSubTriggerSourceContext(engine: GameEngine, sub: SubTriggerSubscription, payload: TriggerInfo): EffectContext | undefined;
/**
 * Has engine loose-anchored watcher's source card left the root zone it was installed from?
 * CR §15-4-4-3 (KB Q2671, Q2805): the card must still be in the trash, still in the hand, or
 * still in security AND face-up — otherwise the pending effect can no longer activate.
 *
 * Only a zone-resident watcher carries a recorded zone (see `SubTriggerSubscription`'s
 * `sourceRootZone`); everything else is never dropped by engine check — an already-activated
 * effect's one-shot consequence (Q1495), a source in no nameable zone (§9-1-4), and a
 * permanent-anchored watcher, whose lifecycle `dropPermanent` already owns.
 *
 * Departure LATCHES: once observed, the watcher stays dead even if the card returns, so a
 * trash -> hand -> trash round trip inside one window cannot revive it (§15-4-4-3) — the same
 * one-way semantics as `everCollected`/`departed` in `effects/stack.ts`. Like those sets, engine
 * can only observe moves that happen BETWEEN context builds: a move made and undone inside a
 * single effect body is invisible to it (see the note in `stack.test.ts`).
 */
export declare function looseSourceLeftInstallZone(engine: GameEngine, sub: SubTriggerSubscription, sourceInstanceId: string): boolean;
/**
 * Fire a DEFERRED snapshot: watchers whose event already happened but whose activation waited
 * for the resolving effect (a security removal) or the rule fixpoint to finish. They are still
 * simultaneous triggers of one event, so several of them are ordered by their controller just
 * like an immediate fire.
 */
export declare function fireSubTriggerSnapshot(engine: GameEngine, subscriptions: readonly SubTriggerSubscription[], payload: TriggerInfo, boundContexts?: ReadonlyMap<number, EffectContext>): Promise<void>;
/**
 * Comprehensive Rules §3-4-5-6: "Trigger conditions can't be met by cards in breeding areas,
 * except for effects that explicitly specify or reference breeding areas." Its own example is
 * a Tamer's "[Your Turn] When your Digimon digivolves, by suspending engine Tamer, <Draw 1>",
 * which does NOT trigger off a breeding-area digivolution (KB Q870/Q1038; Q4428: only the word
 * "field" spans both areas, "your Digimon" is the battle area alone).
 *
 * The engine still FIRES the digivolve/play/place-under events for a breeding-area subject —
 * a [Breeding] effect on the breeding permanent itself legitimately watches them — so the rule
 * is enforced per WATCHER: one whose source is not itself in the breeding area cannot see a
 * breeding-area subject, and is skipped exactly like a watcher whose source left the field.
 */
export declare function breedingHidesSubjectFrom(engine: GameEngine, event: SubTriggerEventName, payload: TriggerInfo, watcherSource: CardSource): boolean;
//# sourceMappingURL=subTriggers.d.ts.map