import { isDeckFormat } from "@aegis/shared/deckFormat";
import { isTournamentClockSettings } from "@aegis/shared/tournaments/isTournamentClockSettings";
import { banlistDateForSet, normalizeBanlistPolicy, resolveBanlistPolicy } from "./banlistPolicy.js";
import { buildTournamentRules } from "#api/tournaments/rules/buildTournamentRules";
import { isTournamentTiebreaker } from "@aegis/shared/tournaments/isTournamentTiebreaker";
import { isTournamentPoints } from "@aegis/shared/tournaments/isTournamentPoints";
import { isTournamentTopCutSize } from "@aegis/shared/tournaments/isTournamentTopCutSize";
import { playsScoredRounds } from "@aegis/shared/tournaments/playsScoredRounds";
import { tiebreakersForStructure } from "@aegis/shared/tournaments/tiebreakersForStructure";
import { MAX_SWISS_ROUNDS } from "@aegis/shared/tournaments/TournamentTopCutSize";
export const MIN_TOURNAMENT_NAME_LENGTH = 3;
export const MAX_TOURNAMENT_NAME_LENGTH = 80;
export const MIN_TOURNAMENT_PLAYERS = 2;
export const MAX_TOURNAMENT_PLAYERS = 1024;
export const STARTS_AT_PAST_TOLERANCE_MS = 5 * 60_000;
export function validateCreateTournament(input, createdAt) {
    const errors = [];
    if (input.format !== undefined && !isDeckFormat(input.format)) {
        errors.push({ code: "format_invalid", field: "format" });
    }
    if (input.password !== undefined && (typeof input.password !== "string" || input.password.length > 128)) {
        errors.push({ code: "password_invalid", field: "password" });
    }
    if (input.clocks !== undefined && !isTournamentClockSettings(input.clocks)) {
        errors.push({ code: "clock_settings_invalid", field: "clocks" });
    }
    const name = input.name.trim();
    const description = input.description?.trim() ?? "";
    if (description.length > 1000) {
        errors.push({ code: "description_too_long", field: "description" });
    }
    if (name.length < MIN_TOURNAMENT_NAME_LENGTH)
        errors.push({ code: "name_too_short", field: "name" });
    if (name.length > MAX_TOURNAMENT_NAME_LENGTH)
        errors.push({ code: "name_too_long", field: "name" });
    if (!Number.isInteger(input.maxPlayers) ||
        input.maxPlayers < MIN_TOURNAMENT_PLAYERS ||
        input.maxPlayers > MAX_TOURNAMENT_PLAYERS) {
        errors.push({ code: "max_players_out_of_range", field: "maxPlayers" });
    }
    if (!Number.isFinite(input.startsAt) || input.startsAt <= 0) {
        errors.push({ code: "starts_at_invalid", field: "startsAt" });
    }
    else if (input.startsAt < createdAt - STARTS_AT_PAST_TOLERANCE_MS) {
        errors.push({ code: "starts_at_in_past", field: "startsAt" });
    }
    if (input.structure === "single_elimination" && input.topCut) {
        errors.push({ code: "top_cut_requires_swiss", field: "topCut" });
    }
    if (input.structure !== "swiss" && input.structure !== "round_robin" && input.structure !== "single_elimination") {
        errors.push({ code: "structure_invalid", field: "structure" });
    }
    errors.push(...programErrors(input));
    if (input.bestOf !== 1 && input.bestOf !== 3) {
        errors.push({ code: "best_of_invalid", field: "bestOf" });
    }
    errors.push(...banlistErrors(input.banlist));
    if (errors.length > 0)
        return { ok: false, errors };
    const banlist = normalizeBanlistPolicy(input.banlist);
    const rules = buildTournamentRules({
        bestOf: input.bestOf,
        structure: input.structure,
        tiebreakers: input.tiebreakers ?? null,
        points: input.points ?? null,
        rounds: input.rounds ?? null,
        topCutSize: input.topCut ? (input.topCutSize ?? null) : null,
    });
    if (input.clocks) {
        rules.match.swissDurationMs = input.clocks.roundMinutes * 60_000;
        rules.match.topCutDurationMs = input.clocks.eliminationMinutes * 60_000;
        rules.match.finalDurationMs = input.clocks.finalMinutes === null ? null : input.clocks.finalMinutes * 60_000;
        rules.match.overtimeMs = input.clocks.overtimeMinutes * 60_000;
    }
    return {
        ok: true,
        value: {
            input: { ...input, name, description, banlist },
            rules,
            banlistCards: resolveBanlistPolicy(banlist, createdAt),
        },
    };
}
function programErrors(input) {
    const errors = [];
    const topCutSize = input.topCutSize ?? null;
    if (topCutSize !== null && (!input.topCut || !isTournamentTopCutSize(topCutSize))) {
        errors.push({ code: "top_cut_size_invalid", field: "topCutSize" });
    }
    const rounds = input.rounds ?? null;
    if (rounds !== null &&
        (input.structure !== "swiss" || !Number.isInteger(rounds) || rounds < 1 || rounds > MAX_SWISS_ROUNDS)) {
        errors.push({ code: "rounds_invalid", field: "rounds" });
    }
    const tiebreakers = input.tiebreakers ?? null;
    if (tiebreakers !== null) {
        const allowed = new Set(tiebreakersForStructure(input.structure));
        const valid = playsScoredRounds(input.structure) &&
            Array.isArray(tiebreakers) &&
            tiebreakers.length > 0 &&
            tiebreakers.every((tiebreaker) => isTournamentTiebreaker(tiebreaker) && allowed.has(tiebreaker)) &&
            new Set(tiebreakers).size === tiebreakers.length;
        if (!valid) {
            errors.push({ code: "tiebreakers_invalid", field: "tiebreakers" });
        }
    }
    const points = input.points ?? null;
    if (points !== null && (!playsScoredRounds(input.structure) || !isTournamentPoints(points))) {
        errors.push({ code: "points_invalid", field: "points" });
    }
    return errors;
}
function banlistErrors(policy) {
    switch (policy.mode) {
        case "none":
        case "current":
            return [];
        case "as_of_set":
            return banlistDateForSet(policy.setId) === undefined
                ? [{ code: "banlist_set_unknown", field: "banlist", detail: policy.setId }]
                : [];
        default:
            return [{ code: "banlist_mode_unknown", field: "banlist", detail: JSON.stringify(policy) }];
    }
}
