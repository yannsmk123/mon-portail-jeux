import { type CardInstance, type Seat, type ServerEvent, type ZoneRef } from "@aegis/shared";
import { type EffectEnvironment } from "../effects/index.js";
import type { CardSource } from "../effects/CardSource.js";
import type { DecisionApi, EffectContext, GameAccess, Primitives, RemovalCause, TriggerInfo } from "../effects/EffectContext.js";
import type { GameEngine } from "../GameEngine.js";
export declare function effectAccess(engine: GameEngine): GameAccess;
export declare function effectPrimitives(engine: GameEngine, ownerSeat: Seat): Primitives;
export declare function buildEffectContext(engine: GameEngine, source: CardSource, trigger: TriggerInfo, askOverride?: DecisionApi): EffectContext;
/** Resolve the CardSource for a CardInstance against live state (placement/turn lookup). */
export declare function cardSourceOf(engine: GameEngine, instance: CardInstance): CardSource;
/**
 * The framework environment a timing resolution runs against: authoritative state,
 * the effect verbs (fx), the player-decision API (ask), and the per-turn use ledger
 * (shared with activateEffect so maxPerTurn accounting is unified).
 */
export declare function effectEnvironment(engine: GameEngine, trigger: TriggerInfo): EffectEnvironment;
/**
 * CR §3-1-3-1-2: a card that leaves the field returns as a new card, so its [Once Per Turn]
 * effects are available again (EX12-065 replayed by ＜Fortitude＞, KB Q6866). A card still on
 * the field is the same Digimon (§3-4-5, KB Q4253) and keeps its counts. Forgetting at the
 * departure, not after the deletion reactions, keeps the use ＜Fortitude＞'s replay then spends.
 */
export declare function forgetUsesOfCardsLeavingField(engine: GameEngine, event: ServerEvent): void;
/** Expire the effects a card was granted before it left the field once it re-enters (KB Q1148). */
export declare function trackGrantsOfCardsCrossingField(engine: GameEngine, event: ServerEvent): void;
/**
 * Single-sourced per-permanent teardown for every deletion seam. When a permanent
 * leaves the field its three per-permanent ledgers must be dropped together: the
 * modifier ledger (DP/keyword/cost modifiers), the continuous-rule store, and the
 * SubTrigger registry (delayed watchers + reduceCost/prevent REPLACEMENTS). The
 * effect-driven `deletePermanent` primitive does engine inline; combat and the security
 * check delete through raw state access and so route their cleanup here, so a stale
 * watcher or replacement from a source that died in battle/security cannot fire or
 * discount after the source is gone. Mirrors the DNA-digivolve material teardown.
 */
export declare function dropPermanentSubscriptions(engine: GameEngine, permanentId: string): void;
/**
 * Consult active "prevent" leave/delete replacements for the permanents an effect is about to
 * remove (subsystem: delayed-and-rule-effects). Delegates to the standalone
 * `consultLeavePrevention` (testable in isolation), supplying engine engine's registry,
 * permanent lookup, and context builder. Returns the subset whose removal was prevented;
 * default-safe (empty when no prevent replacement is active).
 */
export declare function engineConsultLeavePrevention(engine: GameEngine, permanentIds: string[], cause?: RemovalCause, resolvingSeat?: Seat, opts?: {
    isBounce?: boolean;
    destination?: ZoneRef;
    insteadOnly?: boolean;
    playerAction?: boolean;
    isDigiXros?: boolean;
    keywordPreventions?: {
        interruptsEffect: boolean;
    };
    holdTriggered?: boolean;
}): Promise<Set<string>>;
/**
 * Consult active digivolution-card-trash "redirect" replacements (subsystem:
 * delayed-and-rule-effects; BT10-084 Tactimon, KB Q2002-Q2008) for a trash operation about to
 * target `hostPermanentIds`. Delegates to the standalone `consultDigivolutionTrashRedirect`
 * (testable in isolation), supplying engine engine's registry, permanent lookup, and context
 * builder. Returns the redirected host id, or undefined when nothing changed.
 */
export declare function engineConsultDigivolutionTrashRedirect(engine: GameEngine, hostPermanentIds: string[]): Promise<string | undefined>;
/**
 * Build the concrete effect Primitives bound to engine match (subsystem boundary:
 * effect-primitives owns the verbs, intent-protocol-and-room owns the decision
 * channel they call). The SelectionPort adapts the DecisionManager into the
 * seat-keyed form selection verbs use.
 */
export declare function buildPrimitives(engine: GameEngine): Primitives;
//# sourceMappingURL=effectContext.d.ts.map