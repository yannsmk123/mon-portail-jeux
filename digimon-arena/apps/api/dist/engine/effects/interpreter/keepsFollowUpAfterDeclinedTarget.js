import { canPayCost } from "#api/engine/effects/interpreter/cost/canPay";
function cannotResolve(ctx, action) {
    return (action.kind !== "RawUnparsed" &&
        action.optional === true &&
        action.abortOnDecline === true &&
        "cost" in action &&
        typeof action.cost === "object" &&
        !canPayCost(ctx, action.cost));
}
export function keepsFollowUpAfterDeclinedTarget({ ctx, effect }) {
    const [first, ...followUps] = effect.actions;
    if (!first || first.kind === "RawUnparsed" || first.optional !== true || first.abortOnDecline === true)
        return false;
    return followUps.some((action) => !cannotResolve(ctx, action));
}
