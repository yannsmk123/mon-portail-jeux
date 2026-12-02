export function endsAttackOptionally(action) {
    return action.kind === "EndAttack" && action.optional === true;
}
