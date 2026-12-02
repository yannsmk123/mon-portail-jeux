import { OFFICIAL_TOURNAMENT_REQUEST_MESSAGE_MAX } from "@aegis/shared/tournaments/OfficialTournamentRequest";
export function parseOfficialTournamentRequestMessage(body) {
    const message = typeof body === "object" && body !== null ? body.message : undefined;
    if (message === undefined || message === null) {
        return { message: null };
    }
    if (typeof message !== "string") {
        return undefined;
    }
    const trimmed = message.trim();
    if (trimmed.length > OFFICIAL_TOURNAMENT_REQUEST_MESSAGE_MAX) {
        return undefined;
    }
    return { message: trimmed || null };
}
