import { isTimingActivationDisabled } from "#api/engine/effects/timingActivation";
import { timingLockedEffectPayloads } from "#api/engine/effects/timingLock/timingLockedEffectPayloads";
export function populateTimingLockedEffect({ target, payload, continuous }) {
    const { effect, source, mask } = payload;
    const canActivate = (ctx) => {
        const permanent = source.permanent();
        if (permanent !== undefined && isTimingActivationDisabled(continuous, permanent.permanentId, mask)) {
            return false;
        }
        return effect.canActivate(ctx);
    };
    const locked = Object.assign(target, effect, { canActivate });
    timingLockedEffectPayloads.set(locked, { effect, source, mask, canActivate });
    return locked;
}
