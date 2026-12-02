export function buildSubTriggerEffectKey(sub) {
    if (sub.oncePerTurnKey !== undefined) {
        return `subtrigger/opt/${sub.oncePerTurnKey}/${sub.dedupeKey ?? sub.description}`;
    }
    const anchor = [sub.event, sub.sourcePermanentId ?? "", sub.sourceInstanceId ?? "", sub.dedupeKey ?? ""]
        .map((part) => encodeURIComponent(part))
        .join("~");
    const ordinal = sub.identicalInstallOrdinal === undefined ? "" : `~${sub.identicalInstallOrdinal}`;
    return `subtrigger/${anchor}${ordinal}/${sub.description}`;
}
