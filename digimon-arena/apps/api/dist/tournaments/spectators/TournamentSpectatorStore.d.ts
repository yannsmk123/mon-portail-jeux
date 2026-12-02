import type { AccountStore } from "#api/accounts/AccountStore";
import type { TournamentSpectator } from "@aegis/shared/tournaments/TournamentSpectator";
import type { TournamentSpectatorPolicy } from "@aegis/shared/tournaments/TournamentSpectatorPolicy";
export declare const TOURNAMENT_SPECTATOR_LIMIT = 50;
type PolicyParams = {
    tournamentId: string;
    policy: TournamentSpectatorPolicy;
};
type MembershipParams = {
    tournamentId: string;
    accountId: string;
};
type AddParams = {
    tournamentId: string;
    displayName: string;
    now: number;
};
type AddOutcome = {
    kind: "added";
    spectator: TournamentSpectator;
} | {
    kind: "account_not_found";
} | {
    kind: "limit_reached";
};
export declare class TournamentSpectatorStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    setPolicy({ tournamentId, policy }: PolicyParams): Promise<boolean>;
    list(tournamentId: string): Promise<TournamentSpectator[]>;
    add({ tournamentId, displayName, now }: AddParams): Promise<AddOutcome>;
    remove({ tournamentId, accountId }: MembershipParams): Promise<boolean>;
    isListed({ tournamentId, accountId }: MembershipParams): Promise<boolean>;
    isActiveParticipant({ tournamentId, accountId }: MembershipParams): Promise<boolean>;
}
export {};
//# sourceMappingURL=TournamentSpectatorStore.d.ts.map