export function liveDigivolutionBase(ctx, base) {
    if (!base.topCard)
        return undefined;
    const printed = ctx.game.definitionOf(base.topCard);
    return {
        ...printed,
        nameEn: base.originalNameOverride || printed.nameEn,
        colors: ctx.game.effectiveColors?.(base) ?? printed.colors,
    };
}
