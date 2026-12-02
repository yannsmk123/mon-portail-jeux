import { isTournamentRoundStartMode } from "@aegis/shared/tournaments/isTournamentRoundStartMode";
import { latestReleasedProductLabel } from "@aegis/shared/cards/cardPool";
import { TournamentCategory } from "@aegis/shared/tournaments/TournamentCategory";
import { isTournamentCategory } from "@aegis/shared/tournaments/isTournamentCategory";
export function parseCreateTournament(body) {
    const { name, block, startsAt, maxPlayers, structure, topCut, bestOf, allowBots, banlist } = body;
    if (typeof name !== "string" || !Number.isFinite(startsAt) || !Number.isInteger(maxPlayers))
        return undefined;
    if (structure !== undefined &&
        structure !== "swiss" &&
        structure !== "round_robin" &&
        structure !== "single_elimination") {
        return undefined;
    }
    if (!isOptionalInteger(body.topCutSize) || !isOptionalInteger(body.rounds))
        return undefined;
    if (body.tiebreakers !== undefined && body.tiebreakers !== null && !Array.isArray(body.tiebreakers)) {
        return undefined;
    }
    if (body.points !== undefined &&
        body.points !== null &&
        (typeof body.points !== "object" || Array.isArray(body.points))) {
        return undefined;
    }
    if (bestOf !== undefined && bestOf !== 1 && bestOf !== 3)
        return undefined;
    if (body.description !== undefined && typeof body.description !== "string") {
        return undefined;
    }
    if (body.category !== undefined && !isTournamentCategory(body.category)) {
        return undefined;
    }
    if (body.roundStartMode !== undefined && !isTournamentRoundStartMode(body.roundStartMode)) {
        return undefined;
    }
    if (body.allowBetaCards !== undefined && typeof body.allowBetaCards !== "boolean")
        return undefined;
    if (body.allowBetaCards === true && body.format !== undefined && body.format !== "standard")
        return undefined;
    const policy = banlist === undefined ? { mode: "none" } : parseBanlistPolicy(banlist);
    if (!policy)
        return undefined;
    return {
        input: {
            name,
            roundStartMode: body.roundStartMode,
            allowBetaCards: body.allowBetaCards === true,
            description: body.description,
            category: body.category ?? TournamentCategory.COMMUNITY.value,
            clocks: body.clocks,
            password: body.password,
            format: body.format,
            structure: structure ?? "single_elimination",
            topCut: topCut === true,
            topCutSize: body.topCutSize ?? null,
            rounds: body.rounds ?? null,
            tiebreakers: body.tiebreakers ?? null,
            points: body.points ?? null,
            bestOf: bestOf ?? 1,
            startsAt: Number(startsAt),
            maxPlayers: Number(maxPlayers),
            allowBots: allowBots === true,
            randomBotStyles: body.randomBotStyles === true,
            banlist: policy,
        },
        block: typeof block === "string" && block.trim() ? block.trim() : latestReleasedProductLabel(),
    };
}
function isOptionalInteger(value) {
    return value === undefined || value === null || Number.isInteger(value);
}
function parseBanlistPolicy(value) {
    if (typeof value !== "object" || value === null)
        return undefined;
    const { mode, setId } = value;
    if (mode === "none" || mode === "current")
        return { mode };
    if (mode === "as_of_set" && typeof setId === "string")
        return { mode, setId };
    return undefined;
}
