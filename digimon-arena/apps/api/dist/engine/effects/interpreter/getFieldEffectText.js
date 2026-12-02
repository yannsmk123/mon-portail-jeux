export function getFieldEffectText({ action, ctx }) {
    const effectTextPart = "effectTextPart" in action ? action.effectTextPart : undefined;
    const raw = "raw" in action ? action.raw : undefined;
    return effectTextPart ?? ctx.activeEffectText ?? raw ?? ctx.source.definition.effectText;
}
