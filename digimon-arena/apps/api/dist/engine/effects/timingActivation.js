/** Shared activation gate for timing masks and unconditional timing restrictions. */
export function isTimingActivationDisabled(continuous, permanentId, timing) {
    if (timing === "whenDigivolving" && continuous.hasRestriction(permanentId, "cannotActivateWhenDigivolving")) {
        return true;
    }
    if (timing === "onPlay" && continuous.hasRestriction(permanentId, "activateOnPlay"))
        return true;
    return (continuous.isTimingEffectDisabled(permanentId, timing) && !continuous.hasRestriction(permanentId, "beAffected"));
}
