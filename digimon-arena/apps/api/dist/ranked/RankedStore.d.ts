import type { AccountStore, Deck } from "#api/accounts/AccountStore";
import type { DeckFormat } from "@aegis/shared/deckFormat";
import type { TournamentBanlistCard } from "@aegis/shared/tournaments/index";
import type { RankedQueueView } from "@aegis/shared/ranked/RankedContracts";
import type { RankedRegion } from "@aegis/shared/ranked/RankedRegion";
type CreateRoom = (params: {
    pairId: string;
    format: DeckFormat;
}) => Promise<string>;
type JoinParams = {
    accountId: string;
    deckId: string;
    format: DeckFormat;
    region?: RankedRegion;
    slot: string;
    searchId?: string;
    now?: number;
};
type ClaimParams = {
    accountId: string;
    pairId: string;
    token: string;
    roomId: string;
    now?: number;
    consume?: boolean;
};
export declare class RankedStore {
    private readonly accounts;
    private readonly createRoom?;
    constructor(accounts: AccountStore, createRoom?: CreateRoom | undefined);
    joinQueue({ accountId, deckId, format, region, slot, now, searchId, }: JoinParams): Promise<RankedQueueView>;
    sweepQueue(now?: number): Promise<void>;
    pollQueue(accountId: string, now?: number, searchId?: string): Promise<RankedQueueView>;
    cancelQueue(accountId: string, now?: number, searchId?: string): Promise<void>;
    claimSeat({ accountId, pairId, token, roomId, now, consume, }: ClaimParams): Promise<{
        deck: Deck;
        banlist: TournamentBanlistCard[];
        format: DeckFormat;
    } | undefined>;
    markPlaying(pairId: string, roomId: string, now?: number): Promise<boolean>;
    heartbeat(pairId: string, roomId: string, now?: number): Promise<void>;
    private releaseEntry;
    voidStartedPair(pairId: string, roomId: string): Promise<void>;
    private cleanup;
    private getView;
}
export {};
//# sourceMappingURL=RankedStore.d.ts.map