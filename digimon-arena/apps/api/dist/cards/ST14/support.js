export function hasTrait(definition, names) {
    const traits = [...(definition.types ?? []), ...(definition.forms ?? []), ...(definition.attributes ?? [])];
    return names.some((name) => traits.includes(name));
}
export async function mill(ctx, source, count) {
    const revealed = await ctx.fx.reveal(source.ownerSeat, count, source.cardId);
    if (!revealed.length)
        return;
    const ids = revealed.map(({ instanceId }) => instanceId);
    await ctx.fx.trash(ids, { byEffectSeat: source.ownerSeat });
    await ctx.fx.fireOnDiscardLibrary(source.ownerSeat, ids);
    for (const card of revealed) {
        await ctx.fx.fireWhenTrashedFromDeck(card.cardId, card.instanceId, source.cardId);
    }
}
