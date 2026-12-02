import type { CreateTournamentInput, TournamentBanlistCard, TournamentRules } from "@aegis/shared";
export type TournamentValidationCode = "name_too_short" | "name_too_long" | "description_too_long" | "clock_settings_invalid" | "password_invalid" | "format_invalid" | "structure_invalid" | "best_of_invalid" | "top_cut_requires_swiss" | "top_cut_size_invalid" | "rounds_invalid" | "tiebreakers_invalid" | "points_invalid" | "banlist_mode_unknown" | "banlist_set_unknown" | "max_players_out_of_range" | "starts_at_invalid" | "starts_at_in_past";
export type TournamentValidationError = {
    code: TournamentValidationCode;
    field: keyof CreateTournamentInput;
    detail?: string;
};
export type ValidatedTournament = {
    input: CreateTournamentInput;
    rules: TournamentRules;
    banlistCards: TournamentBanlistCard[];
};
export type ValidationResult = {
    ok: true;
    value: ValidatedTournament;
} | {
    ok: false;
    errors: TournamentValidationError[];
};
export declare const MIN_TOURNAMENT_NAME_LENGTH = 3;
export declare const MAX_TOURNAMENT_NAME_LENGTH = 80;
export declare const MIN_TOURNAMENT_PLAYERS = 2;
export declare const MAX_TOURNAMENT_PLAYERS = 1024;
export declare const STARTS_AT_PAST_TOLERANCE_MS: number;
export declare function validateCreateTournament(input: CreateTournamentInput, createdAt: number): ValidationResult;
//# sourceMappingURL=validation.d.ts.map