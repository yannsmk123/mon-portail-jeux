export function isCannotLeavePlayGrant(grant) {
    return (typeof grant === "object" && grant !== null && grant.cannotLeavePlay === true);
}
