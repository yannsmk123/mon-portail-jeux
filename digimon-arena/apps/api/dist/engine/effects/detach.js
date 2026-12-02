import { KeywordReaction } from "#api/engine/effects/KeywordReaction";
import { buildKeywordReactionId } from "#api/engine/effects/buildKeywordReactionId";
/**
 * Detach (Comprehensive Rules v4.2, §16-46): when this Digimon would leave the battle
 * area other than by its owner's effects, its controller may trash a specified link
 * card to prevent that departure. Q6964 additionally proves that a paid link loses
 * its linked effects before the other battle loser is deleted and Piercing is read.
 * https://world.digimoncard.com/rule/pdf/general_rule.pdf
 */
/** Trait notes printed by one or more ＜Detach ([trait] trait)＞ keywords on `definition`. */
export function detachTraitTokens(definition) {
    const text = definition.effectText ?? "";
    return [...text.matchAll(/[<＜]\s*Detach\s*\(\s*\[([^\]]+)]\s*trait\s*\)\s*[>＞]/gi)].map((match) => match[1]);
}
/**
 * The subset of `permanent`'s own linked cards that carry ANY of `traitTokens` — the parameterized
 * payment required by ＜Detach (trait)＞. Mirrors how `runLink` already
 * assembles a card's trait set (`[...types, ...forms, ...attributes]`) for trait matching.
 */
export function detachableLinkedCards(permanent, traitTokens, definitionOf) {
    if (traitTokens.length === 0)
        return [...permanent.linked];
    return permanent.linked.filter((card) => {
        const def = definitionOf(card);
        const traits = [...(def.types ?? []), ...(def.forms ?? []), ...(def.attributes ?? [])];
        return traitTokens.some((token) => traits.includes(token));
    });
}
/**
 * Detach `instanceId` from `permanent`'s linked cards, PROVIDED it carries one of `traitTokens`
 * (the parameterized payment eligibility). Moves the card to its owner's trash via the existing `trash` primitive
 * (reusing its DP recompute / `whenLinkTrashed` / Overflow handling rather than re-implementing
 * any of it). Returns the detached card, or `undefined` if `instanceId` is not currently one of
 * `permanent`'s linked cards carrying an eligible trait.
 */
export async function detachLinkedCard(permanent, instanceId, traitTokens, definitionOf, deps) {
    const eligible = detachableLinkedCards(permanent, traitTokens, definitionOf);
    if (!eligible.some((card) => card.instanceId === instanceId))
        return undefined;
    const [moved] = await deps.trash([instanceId]);
    return moved;
}
/** Build live keyword reactions for the same ordering/identity seam as authored replacements. */
export function detachLeaveReplacements(permanentIds, deps) {
    return permanentIds.flatMap((id) => {
        const permanent = deps.permanentById(id);
        if (permanent?.topCard === undefined || permanent.inBreeding || !deps.hasDetach(id))
            return [];
        return [
            {
                id: buildKeywordReactionId(KeywordReaction.DETACH.value, id),
                event: "wouldLeavePlay",
                mode: "prevent",
                sourcePermanentId: id,
                sourceInstanceId: permanent.topCard.instanceId,
                activationIdentity: KeywordReaction.DETACH.value,
                description: "＜Detach＞: by trashing 1 eligible link card, this Digimon doesn't leave the battle area.",
                causeAllows: (cause, resolvingSeat) => !(cause === "byEffect" && resolvingSeat === permanent.controllerSeat),
                protects: (_ctx, leavingId) => leavingId === id && deps.hasDetach(id),
                preventCheck: async (ctx) => {
                    const live = deps.permanentById(id);
                    if (live === undefined || !deps.hasDetach(id))
                        return false;
                    const traits = deps.traitTokens(id);
                    const eligible = detachableLinkedCards(live, traits, deps.definitionOf);
                    const name = deps.definitionOf(live.topCard).nameEn;
                    const question = `Trash 1 link card so ${name} doesn't leave the battle area?`;
                    const askCtx = {
                        ...ctx,
                        activeEffectText: `＜Detach${traits.length > 0 ? " (" + traits.map((trait) => "[" + trait + "] trait").join("/") + ")" : ""}＞: trash 1 link card so ${name} doesn't leave the battle area.`,
                    };
                    if (eligible.length === 0) {
                        // An unexecutable optional processing condition cannot be chosen (§15-7-4).
                        return false;
                    }
                    if (ctx.presetOptionalAnswer === false)
                        return false;
                    // Ask yes/no first: a bare "up to 1" link picker let an empty Confirm decline Detach
                    // while the player was still reading it (GitHub #5427).
                    if (ctx.presetOptionalAnswer !== true && !(await askCtx.ask.optional(askCtx, question)))
                        return false;
                    const selected = eligible.length === 1
                        ? [eligible[0].instanceId]
                        : await askCtx.ask.selectCards(askCtx, {
                            candidates: eligible.map((card) => card.instanceId),
                            min: 1,
                            max: 1,
                        });
                    if (selected.length !== 1)
                        return false;
                    return (await detachLinkedCard(live, selected[0], traits, deps.definitionOf, deps)) !== undefined;
                },
            },
        ];
    });
}
