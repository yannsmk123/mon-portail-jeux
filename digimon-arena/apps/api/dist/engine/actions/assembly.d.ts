import { CardInstance, EffectTiming, type AssemblyMaterial, type AssemblyRequirement, type CardDefinition, type GameState, type Seat } from "@aegis/shared";
import type { PlayCardDeps } from "./playCard.js";
/**
 * Assembly (Comprehensive Rules §7-3): a distinct alternate play mode from DigiXros. A card
 * printing "[Assembly -N] <materials>" may be played by placing the EXACT named/traited card
 * count from the player's TRASH (never hand/field, unlike DigiXros) under it, reducing the play
 * cost by a fixed N. Structurally modeled on `actions/digiXros.ts`:
 *   - source zone is trash only (§7-3-1), not hand/battle-area/under-Tamer
 *   - the reduction is a flat `reduceCost`, not per-material scaling
 *   - the exact material count must be placed — no partial Assembly (§7-3-2-4)
 *   - stacking order is dictated by the requirement's slot order for distinct-named slots, and by
 *     the player's own declaration order when the requirement is a single repeated slot (§7-3-2-6)
 *
 * IR coverage: `AssemblyMaterial` carries `names`/`namesExact`/`traits`/`nameOrTrait`/`printedKeywords`/`level`/`levelMin`/
 * `levelMax`/`colors`/`differentLevels`/`differentNames`/`differentColors`/`differentCardNumbers`, all enforced below. The
 * `differentColors` constraint applies to the repeated single-slot form used by EX13-077. `nameOrTrait` mirrors
 * `DigiXrosMaterial.nameOrTrait` for a genuine cross-kind disjunction the compiler can't flatten
 * into one AND-combined `names`+`traits` slot (e.g. EX12-016/-017's "in name or ... trait",
 * BT26-073's "in text or ... trait"). It also preserves alternatives with different trait
 * semantics, such as EX12-031's substring [Aqua]/[Sea Animal] match OR exact [TB] match. A slot
 * with no structured predicate at all (still
 * desc-only after that) is rejected as unenforceable, mirroring `digiXros.ts`'s
 * `materialMatchesSlot` refusal to accept an unconstrained desc-only slot. A level bound WITHOUT
 * a name/trait/nameOrTrait anchor is not sufficient on its own — it would silently accept any
 * card of that level — so that gate stays a hard prerequisite for enforcement.
 */
/** An Assembly play declaration (the `assembly` field of a playCard intent), narrowed for this action. */
export interface AssemblyPlanInput {
    /** Trash instance ids to place under the played card, in stacking-declaration order (left-to-right
     *  per the Assembly requirement's slot order; the player's own order for a same-slot recipe). */
    materialInstanceIds: string[];
}
export interface AssemblyIntent {
    type: "playCard";
    instanceId: string;
    targetSlot?: number;
    assembly: AssemblyPlanInput;
}
export type AssemblyRejection = "not-your-turn" | "wrong-phase" | "decision-pending" | "game-over" | "no-such-player" | "card-not-in-zone" | "not-playable-kind" | "not-assembly" | "no-materials" | "invalid-material" | "insufficient-memory";
export type AssemblyCheck = {
    ok: false;
    reason: AssemblyRejection;
} | {
    ok: true;
    instance: CardInstance;
    definition: CardDefinition;
    requirement: AssemblyRequirement;
    materialInstanceIds: string[];
    cost: number;
};
export interface AssemblyDeps extends Pick<PlayCardDeps, "finalizePlayCost" | "hasBeforePayCost" | "minimumDeferredPlayCost" | "placePendingDigivolution"> {
    maxAffordable(state: GameState, seat: Seat): number;
    payMemory(state: GameState, seat: Seat, cost: number): void;
    /** Apply continuous play-cost modifiers to the printed cost (before the Assembly reduction). */
    adjustedPlayCost?(state: GameState, seat: Seat, definition: CardDefinition, base: number): number;
    /** Seat-level prohibitions suppress the discount without preventing material placement. */
    canReducePlayCost?(state: GameState, seat: Seat): boolean;
    nextPermanentId(): string;
    /** Fire On Play for the placed permanent through the effect stack. */
    fireTiming(state: GameState, seat: Seat, timing: EffectTiming, sourceInstanceId: string): Promise<void>;
    placeMaterialsUnder(targetPermanentId: string, instanceIds: string[]): Promise<unknown>;
    emit?: (event: {
        kind: string;
        [k: string]: unknown;
    }) => void;
}
export interface AssemblyOutcome {
    cardId: string;
    instanceId: string;
    permanentId: string;
    cost: number;
    materialInstanceIds: string[];
}
/** Validate an Assembly play declaration. Pure: mutates nothing. */
export declare function validateAssembly(state: GameState, seat: Seat, intent: AssemblyIntent, deps: Pick<AssemblyDeps, "maxAffordable" | "adjustedPlayCost" | "canReducePlayCost" | "hasBeforePayCost" | "minimumDeferredPlayCost">): AssemblyCheck;
/** Apply a validated Assembly play. */
export declare function applyAssembly(state: GameState, seat: Seat, intent: AssemblyIntent, deps: AssemblyDeps): Promise<{
    ok: false;
    reason: AssemblyRejection;
} | {
    ok: true;
    outcome: AssemblyOutcome;
}>;
/** Whether a material's definition satisfies a single Assembly slot (name/trait AND level gates). */
export declare function materialMatchesAssemblySlot(def: CardDefinition, slot: AssemblyMaterial, destination?: CardDefinition): boolean;
/**
 * Whether `materials` can be assigned to the Assembly recipe `slots`. A repeated single-slot
 * requirement (such as EX13-077) requires every material to match that slot and applies its
 * cross-material `differentLevels`/`differentNames`/`differentColors` flags. Multi-slot
 * requirements use a per-slot partition for disjoint named/traited slots; their distinct-color
 * assignment is not inferred across slots.
 */
export declare function materialsSatisfyAssemblyRecipe(materials: CardDefinition[], slots: AssemblyMaterial[], destination?: CardDefinition): boolean;
/** Material indices in the printed top-to-bottom slot order; repeated slots retain the player's order. */
export declare function assemblyMaterialOrder(materials: readonly CardDefinition[], slots: readonly AssemblyMaterial[], destination?: CardDefinition): number[] | undefined;
/**
 * The first alternative recipe that `materials` fully satisfies. §7-3-2-4 demands the exact
 * count, so a recipe of another size never matches.
 */
export declare function satisfiedAssemblyRequirement(requirements: readonly AssemblyRequirement[], materials: CardDefinition[], destination?: CardDefinition): AssemblyRequirement | undefined;
//# sourceMappingURL=assembly.d.ts.map