import type { LedgerEntry, StandingsRow, TournamentRules } from "@aegis/shared";
export declare const MATCH_WIN_RATE_FLOOR = 0.33;
export type StandingsTiebreaker = "points" | "match_win_rate" | "opponent_match_win_rate" | "opponent_opponent_match_win_rate" | "head_to_head" | "match_wins" | "game_win_rate" | "game_difference" | "opponent_points" | "defeated_opponent_points" | "last_opponent_rank" | "judge_random_draw" | "extra_match";
export declare class UnknownTiebreakerError extends Error {
    readonly tiebreaker: string;
    constructor(tiebreaker: string);
}
export type StandingsParticipant = {
    id: string;
    seed: number | null;
};
export type StandingsOptions = {
    includeBotOpponentsInOpponentRates?: boolean;
};
export type ComputeStandingsInput = {
    ledger: readonly LedgerEntry[];
    standings: TournamentRules["standings"];
    participants?: readonly StandingsParticipant[];
    options?: StandingsOptions;
    drawSeed?: string;
};
export type StandingsDetailRow = StandingsRow & {
    seed: number | null;
    ratedRounds: number;
    ratedPoints: number;
    flooredMatchWinRate: number;
    opponentOpponentMatchWinRate: number;
    gameWinRate: number;
    gameDifference: number;
    opponentPoints: number;
    defeatedOpponentPoints: number;
    lastOpponentRank: number | null;
    botOpponentMatches: number;
    unratedOpponentMatches: number;
};
export type StandingsReport = {
    rows: StandingsDetailRow[];
    unresolvedTiebreakers: StandingsTiebreaker[];
    botOpponentsIncluded: boolean;
};
export declare function computeStandingsReport(input: ComputeStandingsInput): StandingsReport;
export declare function computeStandings(input: ComputeStandingsInput): StandingsRow[];
//# sourceMappingURL=computeStandings.d.ts.map