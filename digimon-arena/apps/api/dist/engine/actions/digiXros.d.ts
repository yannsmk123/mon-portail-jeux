import type { DigivolveCostTriggers } from "./digivolve.js";
import { CardInstance, Permanent, EffectTiming, type CardDefinition, type DigiXrosMaterial, type DigiXrosRequirement, type GameState, type PlayerState, type Seat } from "@aegis/shared";
/**
 * cost block ~670-700).
 *
 * A card that carries a `digiXrosRequirement` may be played by placing the named material cards
 * under it — "When you would play this card, you may place specified cards from your hand/battle
 * area under it. Each placed card reduces the play cost." The play cost is reduced by
 *
 * Default material source zones are the player's HAND and the top cards of the player's BATTLE-AREA
 * Digimon. The TRASH and the cards UNDER the player's TAMERS are legal sources only while a
 * zone-expander Tamer (BT19-079 / BT19-087 / EX4-062) is active — the player suspends those Tamers
 * as the activation cost (the `expanderPermanentIds` in the plan), unlocking up to the expander's
 * per-zone maximum.
 *
 * The whole declaration (which materials, which Tamers to suspend) is carried in the intent and the
 * server validates it atomically — the engine never trusts a client cost, only the chosen pieces.
 */
/** A DigiXros play declaration (the `digiXros` field of a playCard intent), narrowed for this action. */
export interface DigiXrosPlanInput {
    materialInstanceIds: string[];
    expanderPermanentIds?: string[];
    /** When an expander scopes materials to one Tamer, the selected host Tamer. */
    underTamerHostPermanentId?: string;
}
export interface DigiXrosIntent {
    type: "playCard";
    instanceId: string;
    targetSlot?: number;
    digiXros: DigiXrosPlanInput;
}
export type DigiXrosRejection = "not-your-turn" | "wrong-phase" | "decision-pending" | "game-over" | "no-such-player" | "card-not-in-zone" | "not-playable-kind" | "not-digixros" | "no-materials" | "invalid-material" | "invalid-expander" | "insufficient-memory";
/** Where a chosen DigiXros material currently sits (drives how it is placed under the new card). */
type MaterialSource = "hand" | "field" | "trash" | "underTamer";
interface ResolvedMaterial {
    instanceId: string;
    source: MaterialSource;
    definition: CardDefinition;
    /** When source === "field": the battle-area permanent that is relocated whole. */
    fieldPermanentId?: string;
    /** When source === "underTamer": the Tamer permanent hosting the material. */
    hostPermanentId?: string;
    /** A digivolution card declared from the trash it will reach when a "would be played" cost places its host. */
    awaitsRuleTrash?: boolean;
}
export type DigiXrosCheck = {
    ok: false;
    reason: DigiXrosRejection;
} | {
    ok: true;
    instance: CardInstance;
    instanceIndex: number;
    definition: CardDefinition;
    requirement: DigiXrosRequirement;
    materials: ResolvedMaterial[];
    expanderPermanentIds: string[];
    perMaterialReduction: number;
    cost: number;
};
export interface DigiXrosDeps {
    reservedMaterialInstanceIds?(instance: CardInstance): readonly string[];
    conditionalTrashAllowed?(instance: CardInstance): boolean | undefined;
    pendingSelfReduction?(instance: CardInstance): number;
    hasBeforePayCost?(instance: CardInstance): boolean;
    minimumDeferredPlayCost?(instance: CardInstance, baseCost: number): number | undefined;
    maxAffordable(state: GameState, seat: Seat): number;
    payMemory(state: GameState, seat: Seat, cost: number): void;
    /** Apply continuous play-cost modifiers to the printed cost (before the DigiXros reduction). */
    adjustedPlayCost?(state: GameState, seat: Seat, definition: CardDefinition, base: number): number;
    /** Whether the seat may apply DigiXros's own play-cost reduction. */
    canReducePlayCost?(state: GameState, seat: Seat): boolean;
    /** Resolve pay-time effects on the card after the DigiXros material reduction is known. */
    finalizePlayCost?(state: GameState, seat: Seat, instance: CardInstance, definition: CardDefinition, baseCost: number, materialInstanceIds: readonly string[]): Promise<number>;
    /**
     * Returns DigiXros-only granted name aliases for a material card instance (KB Q3068/Q3105/Q3119).
     * These are names the card is "also treated as [X] for a DigiXros" — valid ONLY in material
     * slot matching, not for any other name check. When omitted, no extra aliases are consulted.
     */
    digiXrosNamesOf?(instanceId: string): string[];
    /** Whether this field permanent may replace exactly one otherwise-required DigiXros slot. */
    canSubstituteMaterial?(permanentId: string): boolean;
    /**
     * Digivolution cards the played card's own "would be played" cost may trash by rule before the
     * DigiXros (BT12-112 Q2253). They count as trash materials.
     */
    ruleTrashMaterialCandidates?(playedInstance: CardInstance): readonly CardInstance[];
    nextPermanentId(): string;
    /** Fire On Play for the placed permanent through the effect stack.
     *  `materialCount` carries the number of DigiXros materials used, threaded into the trigger
     *  payload so a `digiXrosCount` condition can gate on "DigiXrosing with N or more cards". */
    fireTiming(state: GameState, seat: Seat, timing: EffectTiming, sourceInstanceId: string, materialCount?: number): Promise<void>;
    placeMaterialsUnder(targetPermanentId: string, instanceIds: string[]): Promise<unknown>;
    /**
     * Place the cards a cross-permanent play-cost reducer (BT10-093) committed. Its "when you would
     * play" effect resolves before the DigiXros, so the DigiXros materials go beneath these cards
     * (KB Q2025).
     */
    placePendingReducerCards?(playedInstanceId: string, permanentId: string): Promise<void>;
    /** Place costs committed while the played permanent did not yet exist. */
    placePendingDigivolution?(playedInstanceId: string, permanentId: string): Promise<void>;
    /** Move a whole battle-area permanent under another as digivolution cards. */
    relocatePermanent(destPermanentId: string, sourcePermanentId: string, opts?: {
        belowTop?: boolean;
        shedOwnCards?: boolean;
    }): boolean;
    /**
     * Resolve the "would leave" interrupts of the chosen field materials before they are placed
     * (§7-2-2-7, §15-8-5-2, Q3724/Q3725). The played card is still only revealed at this point.
     * Returns the material permanents whose leave was prevented or replaced.
     */
    interruptFieldMaterialLeave?(fieldPermanentIds: string[]): Promise<Set<string>>;
    /**
     * Zones an ACTIVE effect grant has opened as DigiXros material sources for this seat, from the
     * engine's `expandDigiXrosZones` ledger (BT17-057's Static "while you have a black Tamer",
     * Q2811). Distinct from the two static tables above: those are properties of the played card,
     * this is live board state that comes and goes with the granting permanent.
     */
    digiXrosExpandedZones?(seat: Seat, playedInstanceId: string): readonly string[];
    /** Per-zone material quotas for the same ledger, when the granting effect supplied them. */
    digiXrosExpandedZoneCounts?(seat: Seat, playedInstanceId: string): Partial<Record<string, number>>;
    canSuspendExpander?(permanent: Permanent): boolean;
    /** Suspend an expander Tamer (the activation cost of unlocking its source zones). */
    suspendPermanent(permanentId: string): Promise<void>;
    holdCostTriggers?(): DigivolveCostTriggers;
    emit?: (event: {
        kind: string;
        [k: string]: unknown;
    }) => void;
}
export interface DigiXrosOutcome {
    cardId: string;
    instanceId: string;
    permanentId: string;
    cost: number;
    materialInstanceIds: string[];
}
/** Validate a DigiXros play declaration. Pure: mutates nothing. */
export declare function validateDigiXros(state: GameState, seat: Seat, intent: DigiXrosIntent, deps: Pick<DigiXrosDeps, "maxAffordable" | "reservedMaterialInstanceIds" | "conditionalTrashAllowed" | "pendingSelfReduction" | "hasBeforePayCost" | "minimumDeferredPlayCost" | "adjustedPlayCost" | "canReducePlayCost" | "digiXrosNamesOf" | "canSubstituteMaterial" | "ruleTrashMaterialCandidates" | "digiXrosExpandedZones" | "digiXrosExpandedZoneCounts" | "canSuspendExpander">): DigiXrosCheck;
/** Apply a validated DigiXros play. */
export declare function applyDigiXros(state: GameState, seat: Seat, intent: DigiXrosIntent, deps: DigiXrosDeps): Promise<{
    ok: false;
    reason: DigiXrosRejection;
} | {
    ok: true;
    outcome: DigiXrosOutcome;
}>;
export declare function normalizeCost(playCost: number): number;
/**
 * Whether `materials` can be assigned to the recipe `slots`. Each material must match a DISTINCT
 * slot (one per DigiXrosConditionElement). A single-slot recipe is the exception: every material
 * must satisfy that one slot (the "place N of [trait]" form).
 *
 * `digiXrosNamesAt` is an optional per-index lookup for name aliases granted to a material only
 * in the DigiXros context (KB Q3068/Q3105/Q3119: "also treated as [X] for a DigiXros").
 */
export declare function materialsSatisfyRecipe(materials: CardDefinition[], slots: DigiXrosMaterial[], digiXrosNamesAt?: (index: number) => string[], canSubstituteAt?: (index: number) => boolean): boolean;
/** Material indices in printed recipe order (leftmost goes directly below the played card).
 * Callers supply a material selection already checked by `materialsSatisfyRecipe`.
 */
export declare function digiXrosMaterialOrder(materials: CardDefinition[], slots: DigiXrosMaterial[], digiXrosNamesAt?: (index: number) => string[], canSubstituteAt?: (index: number) => boolean): number[] | undefined;
/** Build a fresh battle-area Permanent for a hand card being played (shared with Assembly). */
export declare function placePermanent(deps: Pick<DigiXrosDeps, "nextPermanentId">, player: PlayerState, instance: CardInstance, definition: CardDefinition): Permanent;
export {};
//# sourceMappingURL=digiXros.d.ts.map