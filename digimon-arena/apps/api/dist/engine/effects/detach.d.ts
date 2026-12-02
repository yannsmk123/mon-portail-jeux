import type { CardDefinition } from "@aegis/shared";
import type { CardInstance } from "@aegis/shared/schema/CardInstance.js";
import type { ReplacementSubscriptionPrevent } from "./subtriggers.js";
import type { Permanent } from "@aegis/shared/schema/Permanent.js";
/**
 * Detach (Comprehensive Rules v4.2, §16-46): when this Digimon would leave the battle
 * area other than by its owner's effects, its controller may trash a specified link
 * card to prevent that departure. Q6964 additionally proves that a paid link loses
 * its linked effects before the other battle loser is deleted and Piercing is read.
 * https://world.digimoncard.com/rule/pdf/general_rule.pdf
 */
/** Trait notes printed by one or more ＜Detach ([trait] trait)＞ keywords on `definition`. */
export declare function detachTraitTokens(definition: Pick<CardDefinition, "effectText">): string[];
/**
 * The subset of `permanent`'s own linked cards that carry ANY of `traitTokens` — the parameterized
 * payment required by ＜Detach (trait)＞. Mirrors how `runLink` already
 * assembles a card's trait set (`[...types, ...forms, ...attributes]`) for trait matching.
 */
export declare function detachableLinkedCards(permanent: Permanent, traitTokens: readonly string[], definitionOf: (card: CardInstance) => CardDefinition): CardInstance[];
/** What `detachLinkedCard` needs from the engine to perform the move (injected, not duplicated). */
export interface DetachDeps {
    /** The existing link/trash primitive (`effects/primitives.ts`'s `trash`). */
    trash(instanceIds: string[]): Promise<CardInstance[]>;
}
/**
 * Detach `instanceId` from `permanent`'s linked cards, PROVIDED it carries one of `traitTokens`
 * (the parameterized payment eligibility). Moves the card to its owner's trash via the existing `trash` primitive
 * (reusing its DP recompute / `whenLinkTrashed` / Overflow handling rather than re-implementing
 * any of it). Returns the detached card, or `undefined` if `instanceId` is not currently one of
 * `permanent`'s linked cards carrying an eligible trait.
 */
export declare function detachLinkedCard(permanent: Permanent, instanceId: string, traitTokens: readonly string[], definitionOf: (card: CardInstance) => CardDefinition, deps: DetachDeps): Promise<CardInstance | undefined>;
/** Build live keyword reactions for the same ordering/identity seam as authored replacements. */
export declare function detachLeaveReplacements(permanentIds: readonly string[], deps: {
    permanentById(id: string): Permanent | undefined;
    hasDetach(id: string): boolean;
    traitTokens(id: string): readonly string[];
    definitionOf(card: CardInstance): CardDefinition;
    trash(instanceIds: string[]): Promise<CardInstance[]>;
}): ReplacementSubscriptionPrevent[];
//# sourceMappingURL=detach.d.ts.map