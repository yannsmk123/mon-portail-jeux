import type { TournamentRoundStartMode } from "#shared/tournaments/TournamentRoundStartMode";
import type { BotStyle } from "#shared/bot/BotStyle";
import type { TournamentCategory } from "#shared/tournaments/TournamentCategory";
import type { TournamentCancellationReason } from "#shared/tournaments/TournamentCancellationReason";
import type { DeckFormat } from "#shared/deckFormat";
import type { TournamentClockSettings } from "#shared/tournaments/TournamentClockSettings";
import type { TournamentSpectatorPolicy } from "#shared/tournaments/TournamentSpectatorPolicy";
import type { TournamentTiebreaker } from "#shared/tournaments/TournamentTiebreaker";
import type { TournamentPoints } from "#shared/tournaments/TournamentPoints";
export type TournamentStructure = "swiss" | "round_robin" | "single_elimination";
export type TournamentStatus = "draft" | "registration" | "check_in" | "running" | "finished" | "cancelled";
export type PhaseKind = "swiss" | "top_cut" | "single_elimination";
export type PhaseStatus = "scheduled" | "running" | "frozen" | "finished";
export type RoundStatus = "scheduled" | "published" | "resolving" | "closed";
export type MatchStatus = "scheduled" | "awaiting_players" | "playing" | "overtime" | "resolved";
export type GameStatus = "allocated" | "room_claimed" | "playing" | "finished" | "voided";
export type RegistrationStatus = "registered" | "checked_in" | "active" | "dropped" | "disqualified";
export type ParticipantKind = "human" | "bot";
export type BanlistPolicy = {
    mode: "none";
} | {
    mode: "current";
} | {
    mode: "as_of_set";
    setId: string;
};
export type TournamentBanlistCard = {
    cardId: string;
    status: "restricted" | "banned" | "banned_pair";
    allowedCopies: number;
    pairPartnerIds?: readonly string[];
};
export type CreateTournamentInput = {
    allowBetaCards?: boolean;
    roundStartMode?: TournamentRoundStartMode;
    category?: TournamentCategory;
    format?: DeckFormat;
    password?: string;
    clocks?: TournamentClockSettings;
    name: string;
    description?: string;
    structure: TournamentStructure;
    topCut: boolean;
    topCutSize?: number | null;
    rounds?: number | null;
    tiebreakers?: readonly TournamentTiebreaker[] | null;
    points?: TournamentPoints | null;
    bestOf: 1 | 3;
    startsAt: number;
    maxPlayers: number;
    allowBots: boolean;
    randomBotStyles?: boolean;
    banlist: BanlistPolicy;
};
export type SwissTimeoutPolicy = "draw" | "double_loss" | "extra_turns_then_draw";
export type EliminationTimeoutPolicy = "extra_turns_then_state_tiebreak";
export type TournamentRules = {
    match: {
        winsRequired: 1 | 2;
        swissDurationMs: number | null;
        topCutDurationMs: number | null;
        finalDurationMs: number | null;
        overtimeMs: number;
    };
    attendance: {
        joinGraceMs: number;
        gameLossAtMs: number | null;
        matchLossAtMs: number;
    };
    timeout: {
        swiss: SwissTimeoutPolicy;
        elimination: EliminationTimeoutPolicy;
        swissExtraTurns?: number;
        eliminationExtraTurns?: number;
        stateTiebreakers?: readonly string[];
    };
    standings: {
        winPoints: number;
        drawPoints: number;
        lossPoints: number;
        byePoints: number;
        tiebreakers: readonly string[];
        winRateFloor?: number;
    };
    program?: {
        rounds: number | null;
        topCutSize: number | null;
    };
};
export declare function swissRoundCount(participants: number): number;
export declare function topCutSize(participants: number): number;
export type PairingReason = "same_score" | "pair_down" | "rematch_unavoidable" | "bye_no_prior_bye" | "bye_repeat" | "round_robin_schedule";
export type MatchOutcome = "win" | "loss" | "draw" | "bye" | "double_loss" | "no_show_loss" | "concession";
export type LedgerEntry = {
    participantId: string;
    opponentId: string | null;
    opponentKind: ParticipantKind | null;
    roundNumber: number;
    outcome: MatchOutcome;
    gamesWon?: number | null;
    gamesLost?: number | null;
};
export type StandingsRow = {
    participantId: string;
    rank: number;
    points: number;
    matchWinRate: number;
    opponentMatchWinRate: number;
    wins: number;
    losses: number;
    draws: number;
    byes: number;
    gameWinRate?: number;
    opponentOpponentMatchWinRate?: number;
    opponentPoints?: number;
    defeatedOpponentPoints?: number;
    gameDifference?: number;
    lastOpponentRank?: number | null;
};
export type ParticipantView = {
    id: string;
    kind: ParticipantKind;
    displayName: string;
    status: RegistrationStatus;
    seed: number | null;
    accountId?: string | null;
    botStyle?: BotStyle | null;
};
export type TournamentSummary = {
    allowBetaCards?: boolean;
    roundStartMode?: TournamentRoundStartMode;
    category?: TournamentCategory;
    myEntry?: {
        status: RegistrationStatus;
        checkInOpensAt: number | null;
        checkInClosesAt: number | null;
    };
    format?: DeckFormat;
    passwordProtected?: boolean;
    discordAnnounce?: boolean;
    discordUrl?: string | null;
    spectatorPolicy?: TournamentSpectatorPolicy;
    id: string;
    name: string;
    description?: string;
    status: TournamentStatus;
    structure: TournamentStructure;
    topCutEnabled: boolean;
    topCutSize: number | null;
    bestOf: 1 | 3;
    allowBots: boolean;
    randomBotStyles?: boolean;
    startsAt: number;
    maxPlayers: number;
    registeredCount: number;
    banlistPolicy: BanlistPolicy;
    circuitId?: string | null;
    winnerDisplayName?: string | null;
};
export type SeriesScoreView = {
    participantIds?: readonly [string | null, string | null];
    winnerSeat?: 0 | 1 | null;
    matchId: string;
    seriesId: string | null;
    status: MatchStatus;
    participant0Id: string | null;
    participant1Id: string | null;
    wins0: number;
    wins1: number;
    currentGameIndex: number | null;
    joinDeadlineAt: number | null;
    seriesDeadlineAt: number | null;
    presentAt?: readonly [number | null, number | null];
    winnerParticipantId: string | null;
    /**
     * Why the pairer put these two together, when it recorded one. Optional because a match created
     * outside the Swiss pairer — a bracket confrontation, a legacy row — has no pairing decision to
     * explain.
     *
     * Published so a player can see that they were paired DOWN, or into an unavoidable rematch,
     * rather than being left to infer a mistake from an opponent whose record does not match theirs.
     */
    pairingReason?: PairingReason | null;
};
export type RoundView = {
    number: number;
    status: RoundStatus;
    publishedAt: number | null;
    matches: SeriesScoreView[];
};
export type PhaseView = {
    id: string;
    kind: PhaseKind;
    status: PhaseStatus;
    plannedRounds: number | null;
    rounds: RoundView[];
};
export type TournamentView = TournamentSummary & {
    participants: ParticipantView[];
    phases: PhaseView[];
    standings: StandingsRow[];
    rules: TournamentRules | null;
    banlistCards: TournamentBanlistCard[];
    serverNow: number;
    canSpectate?: boolean;
    cancellationReason?: TournamentCancellationReason | null;
};
//# sourceMappingURL=index.d.ts.map