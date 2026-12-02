import { effectProvenanceKinds } from "#api/engine/effects/effectProvenance";
export async function runWithReplacementSource({ ctx, subCtx, decodeText, body }) {
    const previousTiming = subCtx.activeTiming;
    const previousText = subCtx.activeEffectText;
    if (decodeText !== undefined) {
        subCtx.activeTiming = "AllTurns";
        subCtx.activeEffectText = decodeText;
    }
    else {
        subCtx.activeTiming ??= ctx.activeTiming;
        subCtx.activeEffectText ??= ctx.activeEffectText;
    }
    subCtx.fx.enterEffectResolution?.(subCtx.source.ownerSeat, effectProvenanceKinds(subCtx), subCtx.source.permanent()?.permanentId);
    try {
        return await body();
    }
    finally {
        subCtx.activeTiming = previousTiming;
        subCtx.activeEffectText = previousText;
        subCtx.fx.leaveEffectResolution?.();
    }
}
