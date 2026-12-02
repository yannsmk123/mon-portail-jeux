import type { OfficialTournamentRequest } from "@aegis/shared/tournaments/OfficialTournamentRequest";
import type { AccountStore } from "#api/accounts/AccountStore";
export type OfficialTournamentRequestFailure = "tournament_not_found" | "not_organizer" | "tournament_already_started" | "already_official" | "request_pending";
type SubmitParams = {
    tournamentId: string;
    accountId: string;
    reporterName: string;
    message: string | null;
    at?: number;
};
export declare class OfficialTournamentRequestStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    organizerOf(tournamentId: string): Promise<string | undefined>;
    latest(tournamentId: string): Promise<OfficialTournamentRequest | null>;
    submit({ tournamentId, accountId, reporterName, message, at, }: SubmitParams): Promise<OfficialTournamentRequest | {
        error: OfficialTournamentRequestFailure;
    }>;
    cancel(tournamentId: string, accountId: string): Promise<boolean>;
    private readLatest;
    private transaction;
}
export {};
//# sourceMappingURL=OfficialTournamentRequestStore.d.ts.map