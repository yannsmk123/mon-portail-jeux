import type { AccountStore } from "#api/accounts/AccountStore";
import type { ParticipantStore } from "#api/tournaments/participants/ParticipantStore";
type Params = {
    accounts: AccountStore;
    participants: ParticipantStore;
    now: number;
};
export declare function expireUnstartedTournaments({ accounts, participants, now }: Params): Promise<number>;
export {};
//# sourceMappingURL=expireUnstartedTournaments.d.ts.map