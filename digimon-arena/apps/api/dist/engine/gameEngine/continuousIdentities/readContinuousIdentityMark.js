export function readContinuousIdentityMark(engine) {
    return {
        subTriggers: engine.subTriggers.identityMark(),
        costAdjustments: engine.modifiers.identityMark(),
        customEffectGrants: engine.continuous.identityMark(),
        windowToken: engine.windowTokenSeq,
    };
}
