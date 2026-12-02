export function withCausingEffectBody(payload, causingEffectBody) {
    if (payload.causingEffectBody !== undefined || causingEffectBody === undefined)
        return payload;
    return { ...payload, causingEffectBody };
}
