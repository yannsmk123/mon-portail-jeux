const DELETABLE_STATUSES = ["draft", "registration", "check_in"];
export function isTournamentDeletable(status) {
    return DELETABLE_STATUSES.includes(status);
}
