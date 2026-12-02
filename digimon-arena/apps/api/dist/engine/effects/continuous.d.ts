import type { RuntimeReferenceRegistry } from "#api/engine/snapshot/RuntimeReferenceRegistry";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
import type { ContinuousLedgerState } from "#api/engine/effects/ContinuousLedgerState";
import type { RuntimeCallbackRegistry } from "#api/engine/snapshot/RuntimeCallbackRegistry";
import type { RuntimeGraphSnapshot } from "#api/engine/snapshot/RuntimeGraphSnapshot";
import { CardKind, EffectDuration, type CardColor, type CardDefinition, type GameState, type FieldEffectView, type Seat, type Keyword, type ZoneRef } from "@aegis/shared";
import type { Restriction } from "./EffectContext.js";
import type { DurationBoundary } from "./modifiers.js";
import type { LinkCostReductionGrant, PlayerCustomEffectGrant, PlayerRestrictionEntry, StackEffectConferral } from "./continuous/entries.js";
import type { CustomEffectGrant, DisableTimingMask, OnDeletionAtEndOfAttackProjection, PlayMatch } from "./continuous/policies.js";
export type { LinkCostReductionGrant, StackEffectConferral } from "./continuous/entries.js";
export type { CustomEffectGrant, DisableTimingMask, OnDeletionAtEndOfAttackProjection, PlayMatch, } from "./continuous/policies.js";
export { effectiveColors, effectiveKinds, effectiveNames, effectiveTraits } from "./continuous/effective.js";
/**
 * Continuous-effect application layer (subsystem: static-continuous-effects).
 *
 * Some card text does not perform a one-shot mutation but imposes an ongoing
 * RULE while the source is in play (or for a bounded duration): a Digimon that
 * "can't attack", an "attack target can't change", a name/trait alias ("also
 * treated as [X]"), or a permission ("use this card without meeting its color
 * requirements"). source these are queried at decision points (can-attack,
 * can-change-target, name comparison, color-cost check) rather than stored as a
 * stat. This ledger is the server-only store the engine's combat / turn / cost
 * code reads at those points.
 *
 * Scope (consistent with the `core` effect-primitives sibling, modifiers.ts): it
 * OWNS the continuous-rule store and the boundary sweep. It does NOT itself drive
 * combat/turn legality — the consumers (combat legality, attack target change,
 * card-name comparison, color-cost check) read it. Recording a rule is therefore a
 * REAL effect (authoritative server state survives until its boundary), not a
 * silent no-op; the read sites are documented TODOs where not yet wired.
 *
 * Pairs with ModifierLedger: that one owns numeric DP/pierce/evo-cost windows; this
 * one owns boolean restrictions, name/trait aliases, and color-cost waivers. They
 * share the same DurationBoundary sweep contract so the engine clears both at once.
 */
/**
 * Marks an entry as produced by a PERSISTENT (static / `EffectTiming.None`) effect
 * rather than a one-shot triggered one. The continuous-recompute pass
 * (GameEngine.recomputeContinuousEffects) clears `continuous` entries and re-derives
 * them by re-firing the static effects; a one-shot entry ("gains ＜Blocker＞ until end
 * of turn") is kept and expires only at its own duration boundary. See
 * ModifierLedger.DpModifier.continuous for the numeric sibling.
 */
type SnapshotParams = {
    callbacks?: RuntimeCallbackRegistry;
    objects?: RuntimeObjectRegistry;
    references?: RuntimeReferenceRegistry;
};
type RestoreParams = {
    snapshot: RuntimeGraphSnapshot;
    callbacks?: RuntimeCallbackRegistry;
    objects?: RuntimeObjectRegistry;
    references?: RuntimeReferenceRegistry;
};
export declare class ContinuousEffectLedger {
    private readonly controllerSeatOf?;
    private readonly printedKeywordsOfPermanent?;
    private readonly anyControllerSeatOf?;
    /** Keywords a rule confers without a ledger grant, such as ＜Collision＞'s ＜Blocker＞ during its attack. */
    private readonly ruleGrantedKeywordsOf?;
    private readonly currentAttackerId?;
    private restrictions;
    /** Permanents whose `beAffected` immunity expired in the last sweep (drained by the sweep site). */
    private expiredAffectationRecipients;
    private playerRestrictions;
    private attackTargetRestrictions;
    private canAttackUnsuspendedGrants;
    private vortexCanAttackPlayersGrants;
    private suspendRestrictionSources;
    private unsuspendedDigivolveProhibitions;
    private digivolveIntoConstraints;
    private nameTraitGrants;
    private originalCardInfoOverrides;
    private colorWaivers;
    private keywordGrants;
    private playerKeywordGrants;
    private playerCustomEffectGrants;
    /** Break dependency cycles while a conditional grant asks about other live keywords. */
    private evaluatingKeywordGrants;
    private linkMaxGrants;
    private linkCostReductionGrants;
    private kindGrants;
    private cannotIgnoreDigivolutionFlags;
    private securityAddRestrictions;
    private colorGrants;
    private stackTrashLocks;
    private seatStackTrashLocks;
    private stackCardTrashLocks;
    private securityAttackInversions;
    private stackEffectConferrals;
    private onDeletionAtEndOfAttackProjections;
    private customEffectGrants;
    private grantsOfCardsThatLeftField;
    private nextCustomEffectGrantId;
    private memoryGainPolicies;
    private costReductionBlocks;
    private playProhibitions;
    private securityEffectDisables;
    private effectTimingDisables;
    private playerEffectTimingDisables;
    private dnaLevelOverrides;
    private battleScopes;
    private durationOwners;
    getRuntimeState(): ContinuousLedgerState;
    snapshot({ callbacks, objects, references }?: SnapshotParams): RuntimeGraphSnapshot;
    restore({ snapshot, callbacks, objects, references }: RestoreParams): void;
    restoreRuntimeState(state: unknown): void;
    private assertSnapshotBoundary;
    private anchorDuration;
    beginBattleScope(scopeId: number): void;
    endBattleScope(scopeId: number): void;
    private allEntries;
    private expiresAt;
    /** Record a "can't <restriction>" rule on a permanent for a duration. */
    addRestriction(permanentId: string, restriction: Restriction, duration: EffectDuration, opts?: {
        continuous?: boolean;
        fromSourceKind?: string[];
        byOpponentEffectsOnly?: boolean;
        byEffectsOnly?: boolean;
        exceptInBattle?: boolean;
        originSeat?: Seat;
        sourceKinds?: string[];
    }): void;
    fieldEffectViews(seat: Seat): FieldEffectView[];
    /** Record a duration-scoped rule for every matching permanent a player controls, including future entrants. */
    addPlayerRestriction(seat: Seat, ownerSeat: Seat, restriction: Restriction, duration: EffectDuration, matches: (permanentId: string) => boolean, opts?: {
        continuous?: boolean;
        sourceCardId?: string;
        effectText?: string;
        matchesAsDigimon?: PlayerRestrictionEntry["matchesAsDigimon"];
        fromSourceKind?: string[];
        byOpponentEffectsOnly?: boolean;
        byEffectsOnly?: boolean;
        exceptInBattle?: boolean;
    }): void;
    /** Whether a "Digimon can't digivolve" rule locks the Tamer `permanentId` digivolving as `asDigimon`. */
    isDigivolveLockedAsDigimon(permanentId: string, asDigimon: CardDefinition): boolean;
    addUnsuspendedDigivolveProhibition(seat: Seat, sourceSeat: Seat, duration: EffectDuration): void;
    isUnsuspendedDigivolveProhibited(seat: Seat): boolean;
    /**
     * Whether a permanent currently has a given restriction from any active entry.
     *
     * `sourceKind` is the kind of the card producing the effect being gated (e.g.
     * `"Digimon"`). When an entry carries `fromSourceKind`, it blocks ONLY when the
     * sourceKind is known AND in the list. An unqualified entry (no `fromSourceKind`)
     * blocks regardless of source.
     *
     * `opts.byOpponentEffect` says whether the effect being gated is controlled by the
     * restricted permanent's opponent, which is what a `byOpponentEffectsOnly` entry keys
     * on. Leaving it undefined makes such an entry block anyway: a prohibiting effect takes
     * precedence (Comprehensive Rules §15-1-3), and over-blocking surfaces as a failing test
     * whereas under-blocking is the silent no-op this scoping exists to prevent.
     *
     * `opts.byEffect: false` marks rule processing or battle, which a `byEffectsOnly` entry
     * does not block.
     */
    hasRestriction(permanentId: string, restriction: Restriction, sourceKind?: string, opts?: {
        byOpponentEffect?: boolean;
        byEffect?: boolean;
        inBattle?: boolean;
    }): boolean;
    /** Entries whose live filter is being evaluated, so a filter that reads restrictions can't recurse into itself. */
    private readonly evaluatingPlayerRestrictions;
    private playerRestrictionMatches;
    /** Effects this permanent cannot be affected by cannot keep their restrictions active. */
    private suppressedByEffectImmunity;
    /**
     * Stored copies of a restriction, including entries currently suppressed by an
     * "effects don't affect" immunity. Use this only to prove a restriction is still
     * recorded and will re-apply once the immunity lapses; every enforcement site wants
     * `restrictionCount`, which counts the copies that are effective right now.
     */
    storedRestrictionCount(permanentId: string, restriction: Restriction): number;
    /** Number of independently-stacking copies of a restriction on one permanent. */
    restrictionCount(permanentId: string, restriction: Restriction): number;
    /** Record a target-scoped "can't attack this Digimon" rule. */
    addAttackTargetRestriction(attackerPermanentId: string, targetPermanentId: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Whether this exact attacker is prohibited from attacking this exact defender. */
    cannotAttackTarget(attackerPermanentId: string, targetPermanentId: string): boolean;
    restrictSecurityAddsFromEffect(blockedEffectSeat: Seat, granterSeat: Seat, duration: EffectDuration): void;
    cannotAddSecurityFromEffect(effectSeat: Seat | undefined): boolean;
    /**
     * Arm a BT23-024 suspend-restriction source for `duration` ("until their turn ends" =>
     * UntilOpponentTurnEnd). Idempotent per source while armed: the link trigger fires at most
     * once per turn, and re-arming the same source within a duration just refreshes the entry.
     */
    armSuspendRestrictionSource(permanentId: string, duration: EffectDuration): void;
    suspendRestrictionControllerSeats(): Seat[];
    /** Whether a BT23-024 source is currently armed (read by the continuous recompute). */
    hasSuspendRestrictionSource(permanentId: string): boolean;
    /**
     * Record a positive "can only digivolve into [X]" constraint on a permanent (EX10-035).
     * `matchesInto` is satisfied by the allowed evolving card's definition.
     */
    addDigivolveIntoConstraint(permanentId: string, matchesInto: (def: CardDefinition) => boolean, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /**
     * Whether digivolving `permanentId` into a card with definition `evolvingDef` is allowed by every
     * active `digivolveExceptInto` constraint on it. With no constraint => allowed (the base rule).
     * With one or more => allowed only if EVERY constraint's `matchesInto` accepts the evolving card.
     */
    digivolveIntoAllowed(permanentId: string, evolvingDef: CardDefinition): boolean;
    /** Grant a permanent the ability to also attack opponent unsuspended Digimon. */
    grantCanAttackUnsuspended(permanentId: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
        noDigivolutionCards?: boolean;
        defenderLevelMax?: number;
    }): void;
    /** Whether a permanent may also attack opponent unsuspended Digimon (positive grant). */
    canAttackUnsuspended(permanentId: string): boolean;
    /**
     * Whether EVERY active "can attack unsuspended" grant on this permanent is restricted to
     * defenders with no digivolution cards. Used by combat legality to narrow the defender set
     * for grants like EX1-016 ("...unsuspended Digimon with no digivolution cards"). Returns
     * false when no grant exists or when any grant is unrestricted (ST12-08 widens it back).
     */
    canAttackUnsuspendedRequiresNoDigivolution(permanentId: string): boolean;
    /** Whether at least one active grant accepts this exact unsuspended defender. */
    canAttackUnsuspendedTarget(permanentId: string, defender: {
        level?: number;
        hasDigivolutionCards: boolean;
    }): boolean;
    grantVortexCanAttackPlayers(permanentId: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Whether a permanent's ＜Vortex＞ attack may also target a player (positive grant). */
    vortexCanAttackPlayers(permanentId: string): boolean;
    /** Record a seat-level memory gain lock (rule implementation). */
    addMemoryGainPolicy(seat: Seat, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /**
     * May `seat` gain memory from an effect whose source is `effectSource`?
     * Mirrors ICannotAddMemoryEffect: blocked when a policy applies and the effect
     * is not a Tamer effect.
     */
    canGainMemoryFromEffect(seat: Seat, effectSource: {
        definition: {
            kinds: readonly string[];
        };
    } | undefined): boolean;
    /** Record that `seat` may not reduce play/digivolve costs. */
    addCostReductionBlock(seat: Seat, costType: "play" | "digivolve" | "all", duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Whether cost reductions are forbidden for `seat` and `costType`. */
    blocksCostReduction(seat: Seat, costType: "play" | "digivolve"): boolean;
    /**
     * Record a seat-level play/move prohibition (rule implementation / rule implementation). `seat` is the
     * RESTRICTED player; `sourceSeat` is the effect owner whose perspective the `duration` is
     * framed from (normally opponentOf(seat)).
     */
    addPlayProhibition(seat: Seat, sourceSeat: Seat, match: PlayMatch, mode: "play" | "move" | "playOrMove", duration: EffectDuration, opts?: {
        continuous?: boolean;
        byEffectOnly?: boolean;
        sourceCardId?: string;
        effectText?: string;
    }): void;
    /**
     * Is `seat` forbidden from playing/moving `cardDef` right now? `seat` is the player whose
     * own ACTION or EFFECT is performing the play/move — for a manual play that is the playing
     * player; for an effect-driven play it is the seat the resolving effect is attributed to
     * (so a "your opponent can't play" effect blocks the opponent's actions and effects, but
     * NOT the source player's effects: KB EX7-014 Q4675/Q4676, including tokens (Q3834).
     * `requestedMode` is "play" (play / enter-field, incl. breeding) or "move" (effect-driven
     * or breeding move); a "playOrMove" prohibition matches either.
     * `effectPlay` true means the caller is an effect-driven play path — prohibitions with
     * `byEffectOnly: true` are honored; when false/absent those prohibitions are skipped so
     * normal hand-play is unaffected (KB Q4665–Q4668, Q6245 BT20-020).
     */
    isPlayBlocked(seat: Seat, cardDef: CardDefinition, requestedMode: "play" | "move", effectPlay?: boolean, fromZone?: ZoneRef): boolean;
    /**
     * Record a security-effect disable: while `attackerPermanentId` is the attacker, a flipped
     * security card's [Security] effect does not activate (`sourceKind` "option" => only Option
     * security effects; "any" => any). The security half of the source rule implementation split.
     */
    addSecurityEffectDisable(attackerPermanentId: string, sourceKind: "option" | "any", duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    addSecurityEffectDisableForSeat(attackerSeat: Seat, sourceKind: "option" | "any", duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /**
     * Is the [Security] effect of `securityCard` (definition `securityDef`) suppressed while
     * `attackerPermanentId` is the attacker? True when a disable on that attacker matches —
     * "any" suppresses every security effect; "option" only when the security card is an Option
     *. Consulted in the security-check resolution
     * loop; the card is still trashed (KB Q886), only the effect is skipped.
     */
    isSecurityEffectDisabled(attackerPermanentId: string, securityDef: CardDefinition): boolean;
    /**
     * Record a timing-effect disable: the masked [When Digivolving] / [When Attacking] /
     * [On Play] effects of `permanentId` do not activate. The timing half of the source
     * rule implementation split.
     */
    addEffectTimingDisable(permanentId: string, timings: DisableTimingMask[], duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    addPlayerEffectTimingDisable(seat: Seat, ownerSeat: Seat, timings: DisableTimingMask[], duration: EffectDuration, matches: (permanentId: string) => boolean, opts?: {
        continuous?: boolean;
    }): void;
    /**
     * Is `timing` masked on `permanentId` right now (so its effect at that window may not
     * activate)? Consulted by the per-effect activation gate; callers apply the `beAffected`
     */
    isTimingEffectDisabled(permanentId: string, timing: DisableTimingMask): boolean;
    /** Record a name/trait alias on a permanent (e.g. "also treated as [Leomon]"). */
    addNameTraitGrant(permanentId: string, kind: "name" | "trait", tokens: string[], duration: EffectDuration, opts?: {
        continuous?: boolean;
        digiXrosOnly?: boolean;
        fromRule?: boolean;
        nameContainsOnly?: boolean;
        dynamicTokens?: () => string[];
    }): void;
    /**
     * Name grants in force on a permanent. A `(Rule)` name is original card information, so an
     * effect that replaces the original name removes it too (Q2081/Q2479).
     */
    private activeNameGrants;
    /** Extra name aliases granted to a permanent (lowercased tokens), excluding DigiXros-only grants. */
    grantedNames(permanentId: string): string[];
    /**
     * Additional names that are exact effective identities. A `(Rule)` clause saying a card's
     * name "also contains [X]" is intentionally absent: it satisfies inclusion filters without
     * renaming the card to exactly X (EX13-053/Q7377).
     */
    grantedExactNames(permanentId: string): string[];
    /**
     * Name aliases granted to a permanent that are ONLY valid for DigiXros material matching
     * (lowercased tokens). These must NOT appear in effectiveNames() or ordinary name checks.
     */
    grantedDigiXrosNames(permanentId: string): string[];
    /** Extra trait aliases granted to a permanent (lowercased tokens). */
    grantedTraits(permanentId: string): string[];
    addOriginalCardInfoOverride(permanentId: string, info: {
        name?: string;
        colors?: string[];
    }, duration: EffectDuration, opts?: {
        continuous?: boolean;
        sourceSeat?: Seat;
        sourceKinds?: string[];
    }): void;
    originalCardInfoOverride(permanentId: string): {
        name?: string;
        colors?: string[];
    } | undefined;
    /**
     * Record that an instance may be used/played without meeting its color requirement, or —
     * with `alsoColor` — that one extra colour ALSO satisfies the printed requirement.
     */
    addColorWaiver(instanceId: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
        alsoColor?: CardColor;
    }): void;
    /** Whether an instance's color requirement is waived outright (no colour source needed). */
    hasColorWaiver(instanceId: string): boolean;
    /** Extra colours that currently also satisfy an instance's printed colour requirement. */
    colorRequirementAlternatives(instanceId: string): CardColor[];
    addDnaLevelOverride(permanentId: string, level: number, opts?: {
        intoNames?: string[];
        continuous?: boolean;
    }): void;
    dnaLevelFor(permanentId: string, into: CardDefinition): number | undefined;
    /**
     * Grant a keyword ability to a permanent for a duration ("gains ＜Blocker＞",
     * "gains ＜Rush＞ for the turn"). The combat / keyword-abilities subsystem reads
     * `grantedKeywords` at the relevant decision point; recorded now as real
     * authoritative state so the grant is not a silent no-op.
     * (＜Piercing＞ has its own dedicated pierce store in ModifierLedger; this is the
     * general store for every other keyword.)
     */
    addKeywordGrant(permanentId: string, keyword: string, duration: EffectDuration, amount?: number, opts?: {
        continuous?: boolean;
        active?: () => boolean;
        specifiers?: string[];
        sourceCardId?: string;
        sourceInstanceId?: string;
        sourceEffectText?: string;
        sourceSeat?: Seat;
        sourceKinds?: string[];
    }): void;
    constructor(controllerSeatOf?: ((permanentId: string) => Seat | undefined) | undefined, printedKeywordsOfPermanent?: ((permanentId: string) => readonly string[]) | undefined, anyControllerSeatOf?: ((permanentId: string) => Seat | undefined) | undefined, 
    /** Keywords a rule confers without a ledger grant, such as ＜Collision＞'s ＜Blocker＞ during its attack. */
    ruleGrantedKeywordsOf?: ((permanentId: string) => readonly string[]) | undefined, currentAttackerId?: (() => string | undefined) | undefined);
    /** Grant a keyword to every current and future Digimon permanent controlled by `seat`. */
    addPlayerKeywordGrant(seat: Seat, keyword: string, duration: EffectDuration, amount?: number, opts?: {
        ownerSeat?: Seat;
        matches?: (permanentId: string) => boolean;
        sourceCardId?: string;
        effectText?: string;
    }): void;
    /** Grant a named custom effect to every matching current/future permanent controlled by `seat`. */
    addPlayerCustomEffectGrant(seat: Seat, ownerSeat: Seat, token: string, duration: EffectDuration, matches: (permanentId: string) => boolean): void;
    playerCustomEffectsOf(seat: Seat): readonly PlayerCustomEffectGrant[];
    /** Keywords currently granted to a permanent (with optional amounts). */
    grantedKeywords(permanentId: string): {
        keyword: string;
        amount?: number;
    }[];
    private progressShields;
    /** Grants whose live filter is being evaluated, so a filter that reads keywords can't recurse into itself. */
    private readonly evaluatingPlayerKeywordGrants;
    private playerKeywordGrantMatches;
    /** Effect-gained copies, excluding keywords materialized from printed continuous effects. */
    gainedKeywordCount(permanentId: string, keyword: string): number;
    captureContinuousKeywordGrantsFromOtherSources(permanentId: string, keyword: string, excludedSourceInstanceId: string): {
        sourceInstanceId: string;
        isActive: () => boolean;
    }[];
    /** Capture only the grants that may sustain a keyword already pending activation. */
    capturePendingKeywordGrants(permanentId: string, keyword: string): (() => boolean) | undefined;
    /** Whether a permanent currently has a given keyword from any active grant. */
    hasKeyword(permanentId: string, keyword: string): boolean;
    /** Active parameter alternatives carried by grants such as Decoy (Black/White). */
    keywordSpecifiers(permanentId: string, keyword: string): string[];
    /** Active provenance records for a granted keyword, preserving inherited sources. */
    keywordGrantSources(permanentId: string, keyword: string): Array<{
        sourceCardId?: string;
        sourceInstanceId?: string;
        effectText?: string;
        specifiers?: string[];
    }>;
    private keywordGrantIsActive;
    /**
     * Remove the first active keyword grant matching both `permanentId` and `keyword`
     * (consume-on-resolve semantics for `＜Delay＞` gating: the grant is armed by
     * `GainKeyword(Delay)` on one turn and revoked here when the gated play fires).
     */
    removeKeywordGrant(permanentId: string, keyword: string): void;
    /**
     * Record a `<Link +N>` grant raising a permanent's link limit by `delta`
     *. Read by `linkMax` (mindLink.ts);
     * lapses on dropPermanent / sweep / clearContinuous like every other grant.
     */
    addLinkMaxGrant(permanentId: string, delta: number, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Sum of every active `<Link +N>` delta granted to a permanent (0 when none). */
    linkMaxDelta(permanentId: string): number;
    /**
     * Record a recipient-scoped link-cost-reduction grant.
     * `traits` are matched case-insensitively against a would-link card's traits. Read by
     * `linkCostReduction`; lapses on dropPermanent / sweep / clearContinuous like every grant.
     */
    addLinkCostReductionGrant(permanentId: string, amount: number, traits: string[], duration: EffectDuration, opts?: {
        continuous?: boolean;
        sourceCardId?: string;
        sourceInstanceId?: string;
        controllerSeat?: Seat;
        optional?: boolean;
        oncePerTurnKey?: string;
    }): void;
    /**
     * The link-cost reduction that applies when a card with traits `cardTraits` would link to
     * `recipientId`. Per KB BT25-089 Q6423 multiple reductions do NOT stack on one link declaration,
     * so this returns the LARGEST single matching grant's amount (0 when none matches). A grant with
     * no `traits` (empty) applies to any would-link card.
     */
    linkCostReduction(recipientId: string, cardTraits: readonly string[]): number;
    /** Highest matching declaration-time grant that has not been consumed. */
    linkCostReductionGrant(recipientId: string, cardTraits: readonly string[], used?: (key: string) => boolean): LinkCostReductionGrant | undefined;
    /**
     * Grant a card kind to a permanent for a duration ("this Tamer is also treated as
     * the exported `effectiveKinds` helper; lapses on dropPermanent / sweep /
     * clearContinuous like every other grant.
     */
    addKindGrant(permanentId: string, kinds: CardKind[], duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Additional kinds currently granted to a permanent (CardKind values, deduplicated). */
    grantedKinds(permanentId: string): CardKind[];
    /**
     * Record a seat-level "can't ignore digivolution requirements" rule (documented behavior
     * rule implementation). Read by `cannotIgnoreDigivolution`.
     */
    addCannotIgnoreDigivolution(seat: Seat, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Whether `seat` is currently barred from using ignore-digivolution-requirements effects. */
    cannotIgnoreDigivolution(seat: Seat): boolean;
    /**
     * Grant a continuous additional color to a permanent for a duration ("[Your Turn] This
     * Digimon is also treated as blue"). The color-legality consumers (digivolve EvoCost color
     * check, play-time color requirement) read `grantedColors` and union it with the printed
     * authoritative state so the grant is not a silent no-op; it lapses when the source leaves
     * play (dropPermanent) or its duration/`when` gate stops holding (clearContinuous +
     * recompute), exactly like a granted keyword.
     */
    addColorGrant(permanentId: string, color: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Additional colors currently granted to a permanent (CardColor values, deduplicated). */
    grantedColors(permanentId: string): string[];
    /**
     * Record a "this Digimon's stacked cards can't be trashed by the opponent's effects" lock on
     * `permanentId` (EX11-070's rule implementation; KB Q5943). Read by `stackTrashLocked`,
     * consulted at the digivolution-card trash sites.
     */
    addStackTrashLock(permanentId: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    addSeatStackTrashLock(ownerSeat: Seat, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Whether a permanent's stacked cards are currently locked against trashing (by any active lock). */
    stackTrashLocked(permanentId: string): boolean;
    addStackCardTrashLock(instanceId: string, ownerSeat: Seat, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Whether effects are currently forbidden from trashing this exact stacked card. */
    stackCardTrashLocked(instanceId: string): boolean;
    /**
     * Record a "invert each ＜Security Attack ±N＞ grant on this permanent" rule (EX6-031; KB
     * Q3751/Q3752). Read by `securityAttackInverted`, consulted at the security-check strike count.
     */
    addSecurityAttackInversion(permanentId: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): void;
    /** Whether a permanent's ＜Security Attack ±N＞ grants are currently sign-inverted (any active rule). */
    securityAttackInverted(permanentId: string): boolean;
    /** Drop every continuous rule scoped to a permanent (when it leaves the field). */
    dropPermanent(permanentId: string): void;
    /** Confer a stack card's effects onto its owning permanent. */
    conferStackEffects(targetPermanentId: string, stackInstanceId: string, opts?: {
        continuous?: boolean;
        trigger?: string;
        excludeInherited?: boolean;
        excludeKeywords?: Keyword[];
        inheritedOnly?: boolean;
        granterInstanceId?: string;
    }): void;
    /** Active stack-effect conferrals (GrantStatic grant:"effects"). */
    listStackEffectConferrals(): readonly StackEffectConferral[];
    /** Offer a permanent's [On Deletion] effects at the end of its own attack (BT16-015). */
    projectOnDeletionAtEndOfAttack(permanentId: string, duration: EffectDuration): void;
    /** Permanents currently projecting their [On Deletion] effects into the end-of-attack window. */
    listOnDeletionAtEndOfAttackProjections(): readonly OnDeletionAtEndOfAttackProjection[];
    /**
     * Grant a named custom effect onto a permanent for a duration. Calls without an activation
     * identity are distinct resolved grants and therefore stack. An explicit identity deduplicates
     * only repeated materializations of THAT activation (for example, duplicate entry signals).
     */
    addCustomEffectGrant(instanceId: string, ownerSeat: Seat, token: string, duration: EffectDuration, opts?: {
        activationIdentity?: object;
        isActive?: () => boolean;
        continuous?: boolean;
        sourceCardId?: string;
    }): void;
    /** Keep effects granted to a Digimon attached when that Digimon changes its top card. */
    reanchorCustomEffectGrants(priorTopInstanceId: string, newTopInstanceId: string): void;
    /**
     * A granted card that leaves the field keeps its grants only for the reactions to that exit,
     * such as its own [On Deletion]. Once it re-enters the field it is a new card without them
     * (CR §3-1-3-1-2; BT3-109 KB Q1148).
     */
    markCustomEffectGrantsLeftField(instanceIds: readonly string[]): void;
    dropCustomEffectGrantsOfReenteringCards(instanceIds: readonly string[]): void;
    /** Active named custom effect grants (the collector compiles each token to a real Effect). */
    listCustomEffectGrants(): readonly CustomEffectGrant[];
    identityMark(): number;
    continuousIdentitiesWithin(from: number, until: number): boolean;
    advanceContinuousIdentities(from: number, until: number): void;
    /** Expire all continuous rules whose duration clears at `boundary`; nested battle scopes
     * restrict end-battle cleanup to entries created inside that scope. */
    /**
     * Drain the permanents whose `beAffected` immunity expired since the last call, so the caller
     * can recompute the effects that now apply to them again (KB Q5328).
     */
    takeExpiredAffectationRecipients(): string[];
    sweep(state: GameState, boundary: DurationBoundary, sweepSeat: Seat, battleScopeId?: number): void;
    /**
     * Drop every CONTINUOUS rule (those produced by persistent / static effects), leaving
     * one-shot, duration-scoped rules intact. Called at the start of the engine's
     * continuous-recompute pass so the static effects can be re-derived from a clean slate
     * without double-applying (Comprehensive Rules §15-8-2: persistent effects are
     * constantly re-applied). One-shot rules ("gains ＜Blocker＞ until end of turn") expire
     * only at their own boundary via `sweep`.
     */
    clearContinuous(): void;
    /** Clear everything (fresh match). */
    reset(): void;
}
//# sourceMappingURL=continuous.d.ts.map