import type { AttackRedirection } from "@aegis/shared/schema/AttackRedirection";
import type { CardInstance, GameState, Permanent, Seat } from "@aegis/shared";
import type { GameStateAccess } from "../state/access.js";
import type { MemoryGauge } from "../MemoryGauge.js";
import type { UseTracker } from "../effects/kernel.js";
import type { ContinuousEffectLedger } from "../effects/continuous.js";
import type { ModifierLedger } from "../effects/primitives.js";
import type { SubTriggerRegistry } from "../effects/subtriggers.js";
import type { CollectedEffect } from "../effects/collect.js";
import type { EffectContext, TriggerInfo } from "../effects/EffectContext.js";
import type { EffectEnvironment } from "../effects/index.js";
import type { CardSource } from "../effects/CardSource.js";
import type { AttackDeps, DigivolveDeps, DnaDigivolveDeps, LinkCardDeps, PlayCardDeps } from "../actions/index.js";
import type { AppFusionValidation } from "./types.js";
import type { PendingBlitzAttack } from "./blitz.js";
/**
 * What the projection pass reads and calls. The affordance projections re-run every
 * validator the intent handlers use, so the engine's deps builders are passed as
 * factories rather than duplicated here.
 */
export interface ProjectionDeps {
    readonly omitHandAffordances?: boolean;
    readonly attackRedirectTargetIds: (attacker: Permanent, targetPermanentId?: string) => AttackRedirection;
    readonly state: GameState;
    readonly access: GameStateAccess;
    readonly continuous: ContinuousEffectLedger;
    readonly modifiers: ModifierLedger;
    readonly subTriggers: SubTriggerRegistry;
    readonly memory: MemoryGauge;
    readonly tracker: UseTracker;
    /** Continuous DP deltas as of the last pass, kept across recomputes. */
    readonly continuousDpSeedState: Map<string, number>;
    readonly pendingBlitzAttack: () => PendingBlitzAttack | undefined;
    /** Whether this turn's Main phase has closed while end-of-turn timings still run in Phase.Main. */
    readonly hasMainPhaseEnded: () => boolean;
    readonly deferHandAffordances: boolean;
    readonly effectEnvironment: (trigger: TriggerInfo) => EffectEnvironment;
    readonly buildEffectContext: (source: CardSource, trigger: TriggerInfo) => EffectContext;
    readonly isNewlyPlayedRushAttacker: (permanentId: string) => boolean;
    readonly listCandidateInstances: () => CardInstance[];
    readonly validateAppFusion: (seat: Seat, intent: {
        type: "appFusion";
        permanentId: string;
        instanceId: string;
        linkedInstanceId: string;
    }) => AppFusionValidation;
    readonly attackDeps: () => AttackDeps;
    readonly digivolveDeps: () => DigivolveDeps;
    readonly dnaDigivolveDeps: () => DnaDigivolveDeps;
    readonly playCardDeps: () => PlayCardDeps;
    readonly linkCardDeps: () => LinkCardDeps;
}
export declare class BoardProjection {
    private readonly deps;
    private projectedRouteInstances;
    private handAffordancesStale;
    private projectedLinkInstances;
    private projectedActivatableInstances;
    private projectedActivatablePermanents;
    private oncePerTurnUsedInstances;
    constructor(deps: ProjectionDeps);
    /**
     * A Digimon that just lost "isn't affected by effects" is affected again by an effect it was
     * given while immune (KB Q5328). The DP ledger suppresses such a modifier live but keeps the
     * stored `currentDP` until something recomputes it, so recompute each recipient here.
     */
    recomputeExpiredAffectationRecipients(): void;
    /** Capture continuous DP deltas without including one-shot duration modifiers. */
    continuousDpSeeds(): Map<string, number>;
    updateContinuousDpSeeds(): void;
    /**
     * The number of security cards an attack by `permanentId` checks. Single reader for both
     * the live security-check loop (`strikeFor`) and the {@link syncRestrictions}
     * projection, so the inspector value cannot drift from the rule.
     */
    securityStrikeFor(permanentId: string): number;
    /**
     * Publish the blanket restrictions imposed on each permanent, plus its resolved
     * ＜Security Attack＞ count. Both seats and every phase, like {@link syncSummoningSickness}
     * and unlike {@link syncAttackTargets}: these are board-state facts about the permanent
     * itself, not "can this attack be declared right now", so the client can pulse a freeze
     * the moment a restriction lands, wear a standing debuff badge for as long as one holds,
     * and show a truthful strike count in the inspector.
     */
    syncFieldEffects(): void;
    syncRestrictions(): void;
    projectRestrictions(perm: Permanent): void;
    /**
     * BT23-024 suspend-restriction-with-superlative-exception. For each ARMED source (its [All
     * Turns] link trigger fired `ArmSuspendRestriction` this turn), restrict every OPPONENT
     * battle-area Digimon from suspending EXCEPT the recomputed highest-play-cost one. The exempt
     * set tracks the live board: a newly-played higher-cost Digimon becomes exempt and the prior
     * top loses its exemption (Q5250/Q5251); removing the top re-exempts the next (Q5252); if no
     * opponent Digimon has a play cost, NONE is exempt and all are restricted (Q6025/Q6026). The
     * recorded restrictions are CONTINUOUS, so the recompute's `clearContinuous` drops the prior
     * pass's set before this re-derives it — no accumulation (CR-01). The consume-site is
     * combat/legality.canAttackerDeclare (a "can't suspend" Digimon can't declare a tapping attack).
     */
    applySuspendRestrictionRecompute(): void;
    /**
     * The set of permanents EXEMPT from the BT23-024 suspend restriction: those tied for the highest
     * play cost in `pool`. Permanents with no play cost never qualify (Q6025/Q6026 — when NONE has a
     * cost the set is empty and all are restricted). On a tie the KB exempts EACH highest-cost
     * Digimon (Q5249 "either can be suspended"), so the whole tied group is returned.
     */
    highestPlayCostExemptions(pool: readonly Permanent[]): Set<string>;
    /**
     * Recompute which [Main] activated abilities are currently usable for the turn
     * player's battle-area/breeding permanents, hand cards and trash cards. The server projects the result
     * onto each source so the client can render affordances without embedding rules
     * logic. Hand is private state; loose-card projections are cleared before every
     * pass so an ability cannot leak after the card changes zones.
     */
    syncActivatableEffects(): void;
    /**
     * Collect currently usable [Main] effects for these physical cards, including
     * own effects conferred from a buried digivolution card onto its host.
     */
    activatableEffectsFor(instances: readonly CardInstance[], hasEffectGrants?: boolean): CollectedEffect[];
    syncOncePerTurnUsage(): void;
    syncNegamonPlayEffects(): Promise<void>;
    /** Build a direct-activation context while retaining stack-conferral provenance. */
    activationContext(collected: CollectedEffect): EffectContext;
    /**
     * Re-derive each permanent's resolved keyword list (printed icons ∪ continuous grants)
     * into the synchronized `Permanent.keywords` field so the client can drive keyword-gated
     * affordances (e.g. a ＜Vortex＞ attack) without embedding rules logic. Both seats'
     * battle areas plus breeding are projected (keywords are public information). Run after
     * the continuous-recompute pass has re-derived the grant store, so grants are reflected.
     */
    syncKeywords(): void;
    projectKeywords(perm: Permanent): void;
    /**
     * Publish the active original-card-information override (KB Q2080-Q2084), so the client can
     * show a transformed position for what it now counts as instead of only the printed card.
     * Read straight off the same ledger entry `effectiveNames`/`effectiveColors` consult, so the
     * board can never disagree with the rules. `baseDP` remains the printed calculation
     * baseline, so the active DP rewrite is projected separately.
     */
    projectOriginalCardInfo(perm: Permanent): void;
    /**
     * Publish which permanents entered the field this turn without ＜Rush＞, i.e. which ones
     * cannot declare an ordinary attack yet (Comprehensive Rules §16-1). Both seats and every
     * phase, unlike {@link syncAttackTargets}: the client draws the summoning-sickness ring
     * from this flag and must not re-derive the rule from `enterFieldTurnCount`.
     */
    syncSummoningSickness(): void;
    /**
     * Publish the exact attack targets accepted by the server's combat legality seam.
     * This keeps click, drag and highlighting clients correct for unsuspended-target
     * grants and target-specific restrictions without duplicating card rules in React.
     */
    syncAttackTargets(): void;
    /** Re-publish the projections that only an open Main phase can light. */
    syncMainPhaseAffordances(): void;
    /**
     * Publish, per card in the turn player's hand, whether it can be played right now and
     * which of that player's permanents it can legally digivolve onto — the play-side
     * counterpart to {@link syncAttackTargets}. Hand is private state (`@view`-tagged), so
     * only its owner receives these fields; every other card's projection is cleared each
     * pass so an affordance cannot survive a zone change.
     *
     * A card whose only affordable route is a material declaration (DigiXros / Assembly)
     * cannot be validated without the materials the player has not chosen yet, so an
     * `insufficient-memory` rejection is not treated as unplayable for those cards: the
     * cost reduction is applied from the declaration. Every other rejection still hides it.
     */
    syncHandAffordances(): void;
    flushHandAffordances(): void;
    refreshHandAffordances(): void;
    private projectHandAffordances;
    /**
     * Publish, on every card the turn player could declare a link with (hand cards and
     * battle-area top cards, §6-5-1-4), the battle-area Digimon that `validateLinkCard`
     * accepts as its recipient right now. Cleared on every other instance so a card that
     * changed zones never keeps a stale affordance.
     */
    syncLinkTargets(): void;
}
//# sourceMappingURL=projections.d.ts.map