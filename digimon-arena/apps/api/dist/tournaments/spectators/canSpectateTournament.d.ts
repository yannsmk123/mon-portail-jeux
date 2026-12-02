import type { Account, Tournament } from "#api/accounts/AccountStore";
import type { TournamentSpectatorStore } from "#api/tournaments/spectators/TournamentSpectatorStore";
type Params = {
    tournament: Pick<Tournament, "id" | "createdBy" | "spectatorPolicy">;
    account: Pick<Account, "id" | "isAdmin">;
    spectators: TournamentSpectatorStore;
};
export declare function canSpectateTournament({ tournament, account, spectators }: Params): Promise<boolean>;
export {};
//# sourceMappingURL=canSpectateTournament.d.ts.map