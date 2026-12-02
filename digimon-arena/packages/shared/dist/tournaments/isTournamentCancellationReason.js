import { TournamentCancellationReason } from "#shared/tournaments/TournamentCancellationReason";
export function isTournamentCancellationReason(value) {
    return (typeof value === "string" && Object.values(TournamentCancellationReason).some((reason) => reason.value === value));
}
//# sourceMappingURL=isTournamentCancellationReason.js.map