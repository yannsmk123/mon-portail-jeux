export function isTournamentGameTicket(value) {
    if (!value || typeof value !== "object") {
        return false;
    }
    const ticket = value;
    return (["tournamentId", "matchId", "seriesId", "gameId", "token"].every((key) => typeof ticket[key] === "string" && ticket[key].length > 0) &&
        typeof ticket.expiresAt === "number" &&
        Number.isFinite(ticket.expiresAt));
}
//# sourceMappingURL=isTournamentGameTicket.js.map