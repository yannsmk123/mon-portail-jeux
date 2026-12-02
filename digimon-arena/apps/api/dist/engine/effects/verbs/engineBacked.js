/**
 * The verbs that are a single pass to the engine or a ledger. They were written
 * inline in the returned object rather than as named closures, and stay that way;
 * the Pick is what gives their parameters types, as the object literal used to.
 */
export function createEngineBackedVerbs(pc) {
    const { engine, access, continuous } = pc;
    return {
        setTurnEndMinMemory: (seat, minimum) => engine.memory.setTurnEndMinMemory?.(seat, minimum),
        linkCostReductionUsed: (key) => engine.oncePerTurnFired?.(`link-cost/${key}`) ?? false,
        markLinkCostReductionUsed: (key) => engine.markOncePerTurnFired?.(`link-cost/${key}`),
        customEffectGrants: (permanentId) => continuous
            .listCustomEffectGrants()
            .filter((grant) => grant.instanceId === access.permanentById(permanentId)?.topCard?.instanceId && grant.isActive?.() !== false),
        clearPreparedDigiXrosPlay: (instanceId) => engine.clearPreparedDigiXrosPlay?.(instanceId),
        preparedDigiXrosMaterials: (instanceId) => engine.preparedDigiXrosMaterials?.(instanceId) ?? {
            allowsTrash: false,
            reservedInstanceIds: [],
            ruleTrashMaterials: [],
        },
        prepareDigiXrosPlay: async (instanceId) => engine.prepareDigiXrosPlay?.(instanceId) ?? [],
        prepareDigiXrosPlays: async (instanceIds, simultaneousPlayCount) => {
            if (engine.prepareDigiXrosPlays !== undefined)
                return engine.prepareDigiXrosPlays(instanceIds, simultaneousPlayCount);
            const prepared = {};
            for (const instanceId of instanceIds)
                prepared[instanceId] = (await engine.prepareDigiXrosPlay?.(instanceId)) ?? [];
            return prepared;
        },
    };
}
