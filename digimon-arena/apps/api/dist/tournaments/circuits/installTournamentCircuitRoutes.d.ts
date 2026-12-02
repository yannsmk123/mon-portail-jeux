import type { Express, Request } from "express";
import type { AccountStore, AuthSession } from "#api/accounts/AccountStore";
import type { ParticipantStore } from "#api/tournaments/participants/ParticipantStore";
type Params = {
    app: Express;
    accounts: AccountStore;
    participants: ParticipantStore;
    session: (req: Request) => Promise<AuthSession | undefined>;
    now?: () => number;
    closeRooms?: (roomIds: readonly string[]) => Promise<void>;
};
export declare function installTournamentCircuitRoutes({ app, accounts, participants, session, now, closeRooms, }: Params): void;
export {};
//# sourceMappingURL=installTournamentCircuitRoutes.d.ts.map