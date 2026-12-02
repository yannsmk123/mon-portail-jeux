export function continuousIdentitiesWithinSpan({ engine, span: { from, until } }) {
    return (engine.subTriggers.continuousIdentitiesWithin(from.subTriggers, until.subTriggers) &&
        engine.modifiers.continuousIdentitiesWithin(from.costAdjustments, until.costAdjustments) &&
        engine.continuous.continuousIdentitiesWithin(from.customEffectGrants, until.customEffectGrants));
}
