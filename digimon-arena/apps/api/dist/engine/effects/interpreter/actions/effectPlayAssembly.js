import { assemblyMaterialOrder, materialMatchesAssemblySlot, satisfiedAssemblyRequirement, } from "../../../actions/assembly.js";
import { looseCardsInZone } from "../targeting/loose.js";
import { prepareEffectPlayDigiXros } from "./effectPlayDigiXros.js";
import { assemblyRequirementFor } from "@aegis/shared";
/** Return the largest-reduction printed Assembly recipe currently available in trash. */
export function availableEffectPlayAssembly(ctx, playedCard, reservedMaterialInstanceIds = []) {
    let best;
    for (const requirement of assemblyRequirementFor(playedCard.cardId) ?? []) {
        const available = availableRecipe(ctx, playedCard, requirement, reservedMaterialInstanceIds);
        if (available !== undefined && (best === undefined || available.reduction > best.reduction))
            best = available;
    }
    return best;
}
function availableRecipe(ctx, playedCard, requirement, reservedMaterialInstanceIds) {
    const materials = requirement.materials;
    const reduction = requirement.reduceCost;
    const playedDefinition = ctx.game.definitionOf({ cardId: playedCard.cardId });
    const reserved = new Set([playedCard.instanceId, ...reservedMaterialInstanceIds]);
    const candidates = looseCardsInZone(ctx, playedCard.ownerSeat, "trash").filter((candidate) => {
        if (reserved.has(candidate.instanceId))
            return false;
        const definition = ctx.game.definitionOf({ cardId: candidate.cardId });
        return materials.some((slot) => materialMatchesAssemblySlot(definition, slot, playedDefinition));
    });
    const requiredCount = materials.reduce((sum, slot) => sum + slot.count, 0);
    if (requiredCount === 0 || candidates.length < requiredCount)
        return undefined;
    // Recipe existence is bipartite matching (expanded material slots ↔ trash cards), not
    // subset enumeration. This stays polynomial even for the eight-material recipes.
    const slots = materials.flatMap((slot) => Array.from({ length: slot.count }, () => slot));
    const candidateDefinitions = candidates.map((candidate) => ctx.game.definitionOf({ cardId: candidate.cardId }));
    slots.sort((left, right) => candidateDefinitions.filter((definition) => materialMatchesAssemblySlot(definition, left, playedDefinition))
        .length -
        candidateDefinitions.filter((definition) => materialMatchesAssemblySlot(definition, right, playedDefinition))
            .length);
    const slotForCandidate = new Map();
    function assign(slotIndex, visitedCandidates) {
        for (let candidateIndex = 0; candidateIndex < candidateDefinitions.length; candidateIndex += 1) {
            if (visitedCandidates.has(candidateIndex))
                continue;
            const definition = candidateDefinitions[candidateIndex];
            if (!materialMatchesAssemblySlot(definition, slots[slotIndex], playedDefinition))
                continue;
            visitedCandidates.add(candidateIndex);
            const previousSlot = slotForCandidate.get(candidateIndex);
            if (previousSlot === undefined || assign(previousSlot, visitedCandidates)) {
                slotForCandidate.set(candidateIndex, slotIndex);
                return true;
            }
        }
        return false;
    }
    if (!slots.every((_slot, slotIndex) => assign(slotIndex, new Set())))
        return undefined;
    return {
        reduction,
        materialInstanceIds: [...slotForCandidate.keys()].map((candidateIndex) => candidates[candidateIndex].instanceId),
    };
}
/** Return only the reduction for single-card affordability checks. */
export function availableEffectPlayAssemblyReduction(ctx, playedCard, reservedMaterialInstanceIds = []) {
    return availableEffectPlayAssembly(ctx, playedCard, reservedMaterialInstanceIds)?.reduction ?? 0;
}
/**
 * Prepare every optional Assembly declaration in one effect-play batch.
 *
 * Selection belongs in the interpreter because it owns the seat-scoped decision API. The play
 * primitive receives only validated assignments and performs the atomic material placement before
 * opening each played Digimon's On Play window.
 */
export async function prepareEffectPlayAssembly(ctx, playedCards, reservedMaterialInstanceIds = []) {
    const assemblyMaterialInstanceIdsByPlay = {};
    const assemblyReductionByPlay = {};
    const playedInstanceIds = new Set(playedCards.map(({ instanceId }) => instanceId));
    const reservedMaterialIds = new Set(reservedMaterialInstanceIds);
    for (const playedCard of playedCards) {
        const requirements = assemblyRequirementFor(playedCard.cardId) ?? [];
        if (requirements.length === 0)
            continue;
        const playedDefinition = ctx.game.definitionOf({ cardId: playedCard.cardId });
        const requiredCounts = requirements.map((requirement) => requirement.materials.reduce((sum, slot) => sum + slot.count, 0));
        const materialCandidates = looseCardsInZone(ctx, playedCard.ownerSeat, "trash").filter((candidate) => {
            if (playedInstanceIds.has(candidate.instanceId) || reservedMaterialIds.has(candidate.instanceId))
                return false;
            const definition = ctx.game.definitionOf({ cardId: candidate.cardId });
            return requirements.some((requirement) => requirement.materials.some((slot) => materialMatchesAssemblySlot(definition, slot, playedDefinition)));
        });
        const smallestCount = Math.min(...requiredCounts);
        if (smallestCount === 0 || materialCandidates.length < smallestCount)
            continue;
        const requiredCount = Math.max(...requiredCounts);
        const selected = await ctx.ask.selectCards(ctx, {
            candidates: materialCandidates.map(({ instanceId }) => instanceId),
            min: 0,
            max: requiredCount,
            assemblyCardId: playedCard.cardId,
        });
        const selectedDefinitions = selected
            .map((instanceId) => materialCandidates.find((candidate) => candidate.instanceId === instanceId))
            .filter((candidate) => candidate !== undefined)
            .map((candidate) => ctx.game.definitionOf({ cardId: candidate.cardId }));
        const requirement = satisfiedAssemblyRequirement(requirements, selectedDefinitions, playedDefinition);
        if (requirement === undefined)
            continue;
        assemblyMaterialInstanceIdsByPlay[playedCard.instanceId] = (assemblyMaterialOrder(selectedDefinitions, requirement.materials, playedDefinition) ?? []).map((index) => selected[index]);
        assemblyReductionByPlay[playedCard.instanceId] = requirement.reduceCost;
        for (const instanceId of selected)
            reservedMaterialIds.add(instanceId);
    }
    return { assemblyMaterialInstanceIdsByPlay, assemblyReductionByPlay };
}
/**
 * Play selected loose cards through the one effect-play seam that always prepares DigiXros and
 * Assembly. DigiXros is prepared first, so Assembly cannot reuse its materials. A caller that
 * already ran its own DigiXros choice passes the result, even an empty one, so the player is not
 * asked twice.
 */
export async function playEffectInstances(ctx, playedCards, options = {}, digiXrosOptions = {}) {
    try {
        const callerChoseDigiXros = options?.digiXrosMaterialInstanceIds !== undefined || options?.digiXrosMaterialInstanceIdsByPlay !== undefined;
        const digiXrosMaterialInstanceIdsByPlay = callerChoseDigiXros
            ? (options?.digiXrosMaterialInstanceIdsByPlay ?? {})
            : await prepareEffectPlayDigiXros(ctx, playedCards, [], digiXrosOptions);
        const reservedDigiXrosMaterials = [
            ...(options?.digiXrosMaterialInstanceIds ?? []),
            ...Object.values(digiXrosMaterialInstanceIdsByPlay).flat(),
        ];
        const { assemblyMaterialInstanceIdsByPlay, assemblyReductionByPlay } = await prepareEffectPlayAssembly(ctx, playedCards, reservedDigiXrosMaterials);
        const hasAssembly = Object.keys(assemblyMaterialInstanceIdsByPlay).length > 0;
        const hasDigiXros = Object.keys(digiXrosMaterialInstanceIdsByPlay).length > 0;
        const instanceIds = playedCards.map(({ instanceId }) => instanceId);
        const { digiXrosMaterialInstanceIds, ...playOptions } = options ?? {};
        return await ctx.fx.playInstances(instanceIds, {
            ...playOptions,
            ...(digiXrosMaterialInstanceIds !== undefined && digiXrosMaterialInstanceIds.length > 0
                ? { digiXrosMaterialInstanceIds }
                : {}),
            ...(hasDigiXros ? { digiXrosMaterialInstanceIdsByPlay } : {}),
            ...(hasAssembly
                ? {
                    assemblyMaterialInstanceIdsByPlay: {
                        ...(options?.assemblyMaterialInstanceIdsByPlay ?? {}),
                        ...assemblyMaterialInstanceIdsByPlay,
                    },
                    costDeltaByPlay: Object.fromEntries(instanceIds.map((instanceId) => [
                        instanceId,
                        (options?.costDeltaByPlay?.[instanceId] ?? options?.costDelta ?? 0) +
                            (assemblyReductionByPlay[instanceId] ?? 0),
                    ])),
                }
                : {}),
        });
    }
    finally {
        for (const card of playedCards)
            ctx.fx.clearPreparedDigiXrosPlay?.(card.instanceId);
    }
}
